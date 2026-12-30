# Command Line

`unne` publishes local services from a terminal and can keep tunnels open in the background.

```bash
unne login app.example.com          # once on each computer
unne http 3000 --subdomain shop     # https://shop.example.com
unne postgres                       # PostgreSQL on a port of the server
```

## Commands

| Command | What it does |
| --- | --- |
| `unne login [server]` | [Sign in](/cli/sign-in) through the website |
| `unne logout` | Sign out on this computer |
| `unne http <address>` | Publish a [website or an API](/cli/http-tunnels) |
| `unne websocket <address>`, `graphql <address>`, `grpc <address>` | The same for [WebSocket](/cli/http-tunnels#websocket), [GraphQL](/cli/http-tunnels#graphql) and [gRPC](/cli/http-tunnels#grpc) |
| `unne kubernetes [address]` | Publish a Kubernetes API server |
| `unne tcp <address>` | Publish [any TCP service](/cli/tcp-tunnels) |
| `unne ssh`, `rdp`, `postgres`, `mysql`, `oracle`, `redis` | The same for a known service, with its usual port |
| `unne status` | Show the connection and the [saved tunnels](/cli/background). Also `unne list` |
| `unne start <name>` | Start a saved tunnel |
| `unne stop <name>` | Stop a saved tunnel |
| `unne rm <name>` | Delete a saved tunnel |
| `unne remote-control <value>` | Let the [website start tunnels](/cli/remote-control) here: `off`, `localhost` or `any-host` |
| `unne update` | [Look for a new version](/cli/installation#updating) and install it |
| `unne service install` | Run the background agent as a system service |
| `unne service uninstall` | Remove the service. Saved tunnels stay |
| `unne agent` | Run the background agent in this terminal |

`unne help <command>` shows all options. `unne --version` shows the version.

## Options of tunnels

| Option | For | |
| --- | --- | --- |
| `--subdomain`, `-s` | `http`, `websocket`, `graphql`, `grpc`, `kubernetes` | The name before the server's domain |
| `--host-header` | The same, except `grpc` | Send this `Host` header to the local service. `rewrite` sends the local address |
| `--skip-warning` | The same as `--subdomain` | Open without the [warning page](/cli/http-tunnels#without-the-warning-page): `browser`, `api` or `all`. The administrator must allow it |
| `--port`, `-p` | the others | The port on the server |
| `--background`, `-b` | all | Save the tunnel in the background agent |
| `--name`, `-n` | all | Name of the tunnel, up to 64 characters |

## The local address

| You write | It means |
| --- | --- |
| `3000` | `localhost:3000` |
| `192.168.1.20:8080` | A service on another computer in your network |
| `https://localhost:8443` | A local service with HTTPS, only for types with a subdomain |

The certificate of a local HTTPS service is not checked, so a self-signed one works.
