# HTTP Tunnels

Websites, APIs, [WebSocket](#websocket), [GraphQL](#graphql), [gRPC](#grpc) and [Kubernetes](#kubernetes) get a subdomain.

```bash
unne http 3000
```

The server makes up a name, and your site opens at an address such as `https://k3x9m2ab.example.com`. The terminal shows the address and then every request:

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

An administrator can allow you [only reserved names](/server/users#own-addresses) and those that the server makes up.

## Without the warning page

Before the first visit a browser may show a [warning page](/server/error-pages#warning-page). If the administrator [lets you choose](/server/users#limits), you can leave it out for a tunnel:

```bash
unne http 3000 --skip-warning all
```

| Value | Who does not see the page |
| --- | --- |
| `browser` | People who open the address in a browser |
| `api` | Requests that the code of a web page makes |
| `all` | Both |

Ordinary programs, servers and `curl` never see it. Without the right the tunnel is refused with `warning_required`. If the right is taken back later, an open tunnel stays open and shows the page again.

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

## WebSocket

```bash
unne websocket 3000 --subdomain chat    # or: unne ws 3000
```

The address is shown as `wss://chat.example.com`. A WebSocket also passes through `http` and `graphql` tunnels, so a website that uses one needs no second tunnel. This type is for a service that is only a WebSocket, and lets an administrator allow it separately.

## GraphQL

```bash
unne graphql 4000 --subdomain api
```

It works like an HTTP tunnel, subscriptions included. The list of requests names the operation, such as `mutation AddOrder`, instead of the path.

## gRPC

```bash
unne grpc 50051 --subdomain orders
```

If the local service uses TLS, write `https://localhost:50051`. Its certificate is not checked.

Clients connect to `orders.example.com:443` with TLS. All kinds of calls work, streaming in both directions too.

- gRPC needs this type: it does not pass through an `http` tunnel.
- The local service gets its own address as the host, so `--host-header` has no effect. The public name is in `x-forwarded-host`.
- The list of requests shows the method as the path, such as `/shop.Orders/Add`. A call that failed is marked with its gRPC status.
- When nothing answers, the client gets the status `UNAVAILABLE` with the reason.
- A reverse proxy in front of the server must pass HTTP/2. [Server installation](/server/installation#_6-nginx) has the settings for nginx. Without them clients can use port 8443 of the server, `orders.example.com:8443`.

A new client of the server cannot open this type until an administrator [allows it](/server/users#tunnel-types).

## Kubernetes

A Kubernetes API server is published like a website. It has a type of its own, so that an administrator can allow it separately.

```bash
unne kubernetes --subdomain cluster    # https://localhost:6443
```

`kubectl` must sign in with a token. Client certificates don't pass, because TLS ends at the UNNE server.

## Good to know

- Bodies of any size are streamed. A reverse proxy in front of the server may have a limit of its own.
- An administrator can limit how long a tunnel [stays open](/server/users#limits). Then start it again.
