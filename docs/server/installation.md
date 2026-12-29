# Server Installation

This installs `unns` on Linux behind nginx. If nothing else uses ports 80 and 443 on the machine, you can run it [without nginx](#without-nginx).

`example.com` stands for your domain everywhere below. The website will be at `app.example.com`, and tunnels at `<name>.example.com`.

## What you need

- Linux x86_64 with systemd and a public IP address.
- DNS records for `*.example.com` that point **straight** at this machine. In Cloudflare choose "DNS only": computers connect to port 8443 with a protocol of their own, which its proxy does not pass.
- A certificate for `*.example.com`. The server does not get one by itself yet. With Let's Encrypt a wildcard needs the DNS check.

## 1. Files

Download `unne-linux-x86_64.tar.gz` from [GitHub Releases](https://github.com/unne-cli/core/releases). As root:

```bash
tar -xzf unne-linux-x86_64.tar.gz
cd unne-linux-x86_64

useradd --system --home-dir /var/lib/unne4 --shell /usr/sbin/nologin unne4
install -d /opt/unne4
install -m 755 unns unne /opt/unne4/
cp -r web /opt/unne4/
```

The names with a `4` keep it apart from version 3, if that runs on the same machine.

## 2. Certificate

The server and nginx use copies that the `unne4` user can read:

```bash
install -d -m 750 -g unne4 /etc/unne4-cert
install -m 640 -g unne4 /etc/letsencrypt/live/example.com/privkey.pem /etc/unne4-cert/privkey.pem
install -m 640 -g unne4 /etc/letsencrypt/live/example.com/fullchain.pem /etc/unne4-cert/fullchain.pem
```

Put the last two lines into a deploy hook of certbot as well, followed by `systemctl reload nginx`. The UNNE server picks up new files within a minute without a restart.

## 3. Settings

`/opt/unne4/server.toml`:

```toml
base_domain = "example.com"              # tunnels are at *.example.com
public_url = "https://app.example.com"   # website and API
data_dir = "/var/lib/unne4"
web_root = "/opt/unne4/web"

[listen]
https = "0.0.0.0:8443"                   # computers connect here
http = "127.0.0.1:18080"                 # only nginx connects here
http_mode = "serve"
behind_proxy = true

[tls]
cert = "/etc/unne4-cert/fullchain.pem"
key = "/etc/unne4-cert/privkey.pem"

[tcp]
ports = [20000, 20099]                   # for port tunnels
```

All settings are in [Configuration](/server/configuration).

## 4. Service

`/etc/systemd/system/unne4.service`:

```ini
[Unit]
Description=UNNE 4 server
After=network-online.target
Wants=network-online.target

[Service]
User=unne4
Group=unne4
ExecStart=/opt/unne4/unns serve --config /opt/unne4/server.toml
Restart=always
RestartSec=2
StateDirectory=unne4
StateDirectoryMode=0700
LimitNOFILE=65536
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

```bash
systemctl daemon-reload
systemctl enable --now unne4
curl -s -H 'Host: app.example.com' http://127.0.0.1:18080/api/v1/server
```

The last command prints the server's name and version.

## 5. Administrator

```bash
runuser -u unne4 -- /opt/unne4/unns admin --config /opt/unne4/server.toml admin
```

It prints the password once. Run it after the service has started, so that the database belongs to the right user. For an existing user the same command gives the administrator role and a new password, which helps if you forget yours.

## 6. nginx

`/etc/nginx/conf.d/unne4.conf`:

```nginx
map $http_upgrade $unne4_connection {
    default upgrade;
    ''      '';
}

server {
    listen 443 ssl;
    http2 on;    # before nginx 1.25.1: listen 443 ssl http2;
    server_name app.example.com *.example.com;

    ssl_certificate     /etc/unne4-cert/fullchain.pem;
    ssl_certificate_key /etc/unne4-cert/privkey.pem;

    client_max_body_size 0;

    location / {
        error_page 418 = @grpc;
        if ($content_type ~ ^application/grpc) { return 418; }

        proxy_pass http://127.0.0.1:18080;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $unne4_connection;
        proxy_buffering off;
        proxy_request_buffering off;
        proxy_read_timeout 1h;
        proxy_send_timeout 1h;
    }

    location @grpc {
        grpc_pass grpc://127.0.0.1:18080;
        grpc_set_header Host $host;
        grpc_set_header X-Forwarded-For $remote_addr;
        grpc_set_header X-Forwarded-Proto $scheme;
        grpc_read_timeout 1h;
        grpc_send_timeout 1h;
        client_body_timeout 1h;
        grpc_socket_keepalive on;
    }
}
```

```bash
nginx -t && systemctl reload nginx
```

Other sites on this nginx keep working: an exact name wins over a wildcard. The part about gRPC is only for [gRPC tunnels](/cli/http-tunnels#grpc).

## 7. Firewall

| Port | For |
| --- | --- |
| 443 | Visitors, the website and the API |
| 8443 | Computers with `unne` |
| 20000–20099 | Port tunnels, if you want them |

Keep port 18080 closed. With `behind_proxy` the server believes the headers of whoever connects there.

## 8. Check

On another computer:

```bash
unne login app.example.com
unne http 3000 --subdomain shop
```

## Without nginx

The server can take visitors and computers on port 443 by itself. In `server.toml`:

```toml
base_domain = "example.com"
public_url = "https://app.example.com"
data_dir = "/var/lib/unne4"
web_root = "/opt/unne4/web"

[tls]
cert = "/etc/unne4-cert/fullchain.pem"
key = "/etc/unne4-cert/privkey.pem"
```

Without a `[listen]` section it uses port 443, and port 80 sends visitors to HTTPS. An ordinary user may not open these ports, so add this line to `[Service]` in the unit:

```ini
AmbientCapabilities=CAP_NET_BIND_SERVICE
```

Skip step 6 and open ports 80 and 443 instead of 8443.

## Updating

As root, in the unpacked folder of the new version. Take a copy first:

```bash
systemctl stop unne4
before=/root/unne4-before-$(date +%Y%m%d-%H%M)
install -d -m 700 "$before"
cp -a /opt/unne4 "$before/programs"
cp -a /var/lib/unne4 "$before/data"

install -m 755 unns unne /opt/unne4/
rm -rf /opt/unne4/web && cp -r web /opt/unne4/
systemctl start unne4
```

The server is away for a few seconds. Computers reconnect by themselves and get their addresses back. If the database needs a change, the new version makes it on its first start. Then [hand out the version](/server/updates) to computers.

To go back, stop the service, put both copies back in place and start it again. Everything done after the update is lost then.

## Backup

Stop the service and copy `/var/lib/unne4`, or use `sqlite3 /var/lib/unne4/unne.db ".backup copy.db"` while it runs. Keep `server.toml` too.
