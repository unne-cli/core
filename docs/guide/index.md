# What is UNNE?

UNNE publishes a service that runs on your computer at a public address. You start a tunnel, and a website, an API, a database or a remote desktop on `localhost` can be reached from the internet. It works like ngrok, but the server is yours.

These pages describe **version 4**. Version 3 has [its own documentation](/v3/guide/).

## Parts

| Part | What it does |
| --- | --- |
| **UNNE server** (`unns`) | Runs on a machine with a public IP address. It takes visitors, passes them to tunnels, and has a website for administrators and clients |
| **UNNE CLI** (`unne`) | Runs on your computer, opens tunnels from a terminal, and can keep them open as a system service |
| **UNNE app** | A separate [desktop app](/app/) for Windows |

## How it works

```
visitor ── https://shop.example.com ──► UNNE server ══ one TLS connection ══► unne ──► localhost:3000
```

1. `unne` connects from your computer to the server, so you don't need a public IP address or open ports at home or in the office.
2. The server gives the tunnel an address: a subdomain for websites, a port for everything else.
3. Every visitor becomes a stream inside that one connection, and `unne` passes it to the local service.

More in [How it works](/guide/architecture).

## What you can do

- Publish [websites, APIs, WebSocket, GraphQL and gRPC](/cli/http-tunnels) on a subdomain.
- Publish [SSH, RDP, PostgreSQL, MySQL, Oracle, Redis and any TCP service](/cli/tcp-tunnels) on a port.
- [Keep tunnels open](/cli/background) without a terminal, from the moment the computer starts.
- [Start and stop tunnels from the website](/cli/remote-control), if you allow it on the computer.
- Take [webhooks](/server/webhooks) even while your computer is off, and pass them on to a tunnel.
- Give each client [their own limits, tunnel types and addresses](/server/users).
- [Protect an address](/server/addresses#protection) with a password, a list of networks or a request limit.
- Let people sign in with [your identity provider](/server/identity-provider).
- Get [notifications](/server/notifications) in Telegram or at your own address.

## Not available yet

- The desktop app for macOS. The [command line](/cli/installation) works there.
- Certificates that the server gets by itself. [Give it one](/server/installation#_2-certificate).

## Next

- [Try it on one computer](/guide/try): no domain, no certificate
- [Getting started](/guide/getting-started) with a server of your own
- [Moving from version 3](/guide/upgrading)
