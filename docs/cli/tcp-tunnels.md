# Port Tunnels

Databases, SSH, remote desktop and any other TCP service get a port on the server.

```bash
unne postgres
```

```
  tcp://app.example.com:20017  ->  localhost:5432

  Ctrl+C to stop
```

Connect to that host and port with the usual program:

```bash
psql -h app.example.com -p 20017 -U myuser mydb
```

## Types

| Command | Usual local port | For |
| --- | --- | --- |
| `unne ssh` | 22 | This computer's SSH server |
| `unne rdp` | 3389 | Windows remote desktop |
| `unne postgres` | 5432 | PostgreSQL |
| `unne mysql` | 3306 | MySQL and MariaDB |
| `unne oracle` | 1521 | Oracle Database listener |
| `unne redis` | 6379 | Redis |
| `unne tcp <address>` | none | Anything else |

Add an address if the service is somewhere else:

```bash
unne postgres 5433
unne rdp 192.168.1.20:3389
```

All of them pass bytes in the same way. The type is there so that an administrator can [allow it or not](/server/users#tunnel-types), and so that you can see what a tunnel is for.

## Choosing the port

```bash
unne ssh --port 20022
```

The port must be in the server's range: 20000–29999 unless the administrator [changed it](/server/configuration). Without `--port` the server picks a free one. A saved tunnel asks for the same port again after a restart. An administrator can allow you [only reserved ports](/server/users#own-addresses) and those that the server picks.

## Connecting

```bash
ssh -p 20022 user@app.example.com
mysql -h app.example.com -P 20017 -u myuser -p
redis-cli -h app.example.com -p 20017
```

In Remote Desktop type `app.example.com:20017` as the computer.

::: warning Anyone can reach the port
Scanners find open ports within hours. Publish only services with a strong password or a key, and never a Redis or a database without a password.
:::

## Differences from HTTP tunnels

| | HTTP | Port |
| --- | --- | --- |
| Address | Subdomain | Port of the server |
| Encryption for the visitor | HTTPS by the server | Only what the service itself has |
| List of requests | Yes | No |
| Visitor's IP address | In `X-Forwarded-For` | Not passed on |
| Warning page | If it is on | No |

Between the server and your computer both kinds are encrypted.
