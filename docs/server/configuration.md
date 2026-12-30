# Configuration

`server.toml` holds what the server needs before it can start. Everything else is changed on the website under [Settings](/server/admin-panel#settings).

```bash
unns serve --config /opt/unne4/server.toml
```

Without `--config` the file is `/etc/unne/server.toml`. After a change restart the server. A name it does not know in the file is an error, so a typing mistake does not go unnoticed.

## Settings

| Name | Default | |
| --- | --- | --- |
| `base_domain` | required | Tunnels are at `<name>.<base_domain>`. Lowercase |
| `data_dir` | required | Folder for the database |
| `public_url` | `https://<base_domain>` | Address of the website and the API: the base domain, or one name under it |
| `web_root` | none | Folder with the website. Without it only the API works |
| `updates_dir` | `updates` in `data_dir` | Folder with the [release for computers](/server/updates) |
| `agent_address` | host of `public_url` and port of `listen.https` | Where computers connect, as `host:port`. Set it if they must use another name or port |

### `[listen]`

| Name | Default | |
| --- | --- | --- |
| `https` | `0.0.0.0:443` | Computers, and visitors over HTTPS |
| `http` | `0.0.0.0:80` | Plain HTTP |
| `http_mode` | `redirect` | `redirect` sends visitors to HTTPS. `serve` answers them, for a reverse proxy |
| `behind_proxy` | `false` | Take the visitor's address and scheme from `X-Forwarded-For` and `X-Forwarded-Proto` on the plain HTTP port. Only when nothing but your own proxy can reach that port |

### `[tls]`

| Name | Default | |
| --- | --- | --- |
| `cert` | none | File with the certificate and its chain, PEM |
| `key` | none | File with the private key, PEM |

Set both or neither. The certificate must cover `*.<base_domain>` and the host of `public_url`. Renewed files are loaded within a minute, without a restart.

Without them the server makes a self-signed certificate in `data_dir`. Browsers warn about it, and computers must sign in with `unne login … --ca self-signed.pem`.

### `[tcp]`

| Name | Default | |
| --- | --- | --- |
| `ports` | `[20000, 29999]` | First and last port for [port tunnels](/cli/tcp-tunnels) |
| `bind` | `0.0.0.0` | Address on which these ports are opened |

### `[oidc]`

Sign-in with an [identity provider](/server/identity-provider#settings). Without this section people use a password.

## Names the server keeps

No tunnel can take `www`, `hooks`, `connect` or the name of the website, such as `app`. More names are blocked under **Settings** on the website.

## Log

The server writes to standard error; with systemd read it with `journalctl -u unne4`. The variable `UNNE_LOG` sets how much: `error`, `warn`, `info` (default) or `debug`.

## Commands

| Command | |
| --- | --- |
| `unns serve` | Run the server |
| `unns admin <username>` | Add an administrator, or give a user this role and a new password |
| `unns dev` | [Try UNNE on this computer](/guide/try) |
