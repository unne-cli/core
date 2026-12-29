# HTTP Tunnels

```bash
unne http 3000
```

The server picks a random name, and your site opens at an address such as `https://k3x9m2ab.example.com`. The terminal shows the address and then every request:

```
  https://k3x9m2ab.example.com  ->  localhost:3000

  Ctrl+C to stop

20:41:24  GET     /                                        200       1 ms  1.4 kB
20:41:25  POST    /api/orders                              201      38 ms  212 B
```

## Your own name

```bash
unne http 3000 --subdomain shop
```

A name has 1 to 63 characters: `a–z`, `0–9` and dashes inside. If another device uses it now, `unne` says so and keeps trying. If the name is [reserved](/server/addresses) for someone else, you cannot take it.

## Host header

The local service gets the public name in `Host`, for example `shop.example.com`. Some development servers refuse names they don't know. Send the local address instead:

```bash
unne http 3000 --host-header rewrite
```

Or any other value: `--host-header my-site.test`.

## Local HTTPS

```bash
unne http https://localhost:8443
```

The local certificate is not checked, so a self-signed one works. Visitors see the server's certificate.

## Who is visiting

| Header | Value |
| --- | --- |
| `X-Forwarded-For` | The visitor's IP address |
| `X-Forwarded-Proto` | `https` or `http` |
| `X-Forwarded-Host` | The public name |

The server replaces these headers if a visitor sends them, so the local service can trust them when it is reached only through the tunnel.

## Kubernetes

A Kubernetes API server is published like a website. It has a type of its own, so that an administrator can allow it separately.

```bash
unne kubernetes --subdomain cluster    # https://localhost:6443
```

`kubectl` must sign in with a token. Client certificates don't pass, because TLS ends at the UNNE server.

## Good to know

- WebSocket works.
- Bodies of any size are streamed. A reverse proxy in front of the server may have a limit of its own.
- Before the first visit a browser may show a [warning page](/server/error-pages#warning-page).
- gRPC tunnels don't work yet.
