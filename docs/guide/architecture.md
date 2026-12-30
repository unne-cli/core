# How It Works

```
 visitors                        UNNE server (unns)                    your computer
┌──────────┐  HTTPS   ┌──────────────────────────────────┐        ┌──────────────────────┐
│ browser  │─────────►│ website and API  app.example.com │  TLS   │ agent (unne)         │
│ API      │          │ HTTP tunnels       *.example.com │◄═══════│   ├► localhost:3000  │
│ psql,ssh │─────────►│ port tunnels         20000–29999 │        │   └► localhost:5432  │
└──────────┘   TCP    │ webhooks       hooks.example.com │        └──────────────────────┘
                      └──────────────────────────────────┘
```

## The connection

The part of `unne` that holds the connection is called the **agent**. It opens one TLS connection to the server and keeps it. The server's certificate is always checked. All tunnels of the computer and all their visitors share this connection as separate streams.

Browsers and agents can use the same port: the server tells them apart while TLS starts. Behind a reverse proxy agents need a port of their own, because their protocol is not HTTP.

If the connection is lost, the agent tries again after half a second, then less and less often, up to every 30 seconds. It never gives up, and tunnels return at the same addresses.

## The agent

- `unne http 3000` runs an agent inside the terminal and closes the tunnel with it.
- `unne service install` runs one in the background as a system service. It starts with the computer, before anyone signs in, and opens the [saved tunnels](/cli/background).

Programs on the computer can control the background agent through its [local API](/api/agent). It uses a Unix socket or a Windows named pipe, never a network port, so web pages cannot reach it.

## Addresses

| Tunnel | Public address |
| --- | --- |
| HTTP, WebSocket, GraphQL, gRPC, Kubernetes | A subdomain: `https://shop.example.com` |
| Everything else | A port of the server: `app.example.com:20017` |

An address in use belongs to a **device**, not to a connection. If a computer loses power and comes back before the server has noticed, it gets its address back at once. Another device gets the error `address_in_use`.

An address the server picked is kept with the saved tunnel, so it survives restarts. To be sure that nobody else takes a name, an administrator can [reserve it](/server/addresses).

## HTTP

The server reads the name from the request and passes the request through the tunnel. Bodies are streamed in both directions and are not cut or collected in memory. WebSocket works.

The server sets `X-Forwarded-For`, `X-Forwarded-Proto` and `X-Forwarded-Host`, and replaces values that a visitor sent.

## Security

- One sign-in works on one computer. A copied token, or a copied folder of the agent, is refused elsewhere.
- The server stores only hashes of device tokens and web sessions. Passwords are hashed with Argon2.
- When a device is revoked or an account is turned off, open connections end at once.
- The website can start tunnels on a computer only after [someone allows it on that computer](/cli/remote-control).
- Webhooks answer from their own subdomain, apart from the website.

::: warning
A tunnel is public until you limit it. Protect the local service itself, or set a password, networks or a request limit for a [reserved address](/server/addresses#protection).
:::

## Data

| Where | What |
| --- | --- |
| Server, `data_dir/unne.db` | SQLite database: users, devices, addresses, webhooks, notification recipients, settings, traffic, activity log |
| Server, `server.toml` | [Domain, ports and certificate](/server/configuration) |
| Computer, `agent.json` in the [agent's folder](/cli/configuration#folder) | The sign-in and the saved tunnels |
| Computer, memory | The last 500 requests |
