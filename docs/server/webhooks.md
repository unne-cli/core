# Webhooks

A webhook is an address that takes requests from other services, such as a payment system or a bot, even while your computer is off. The server answers at once, keeps the request, and can pass it on to your tunnel.

```
https://hooks.example.com/qnmj7z34efi32xjxignu2xj4
```

## Make one

Open **Webhooks** on the website and press **Add a webhook**. Put the address into the other service, or try it:

```bash
curl -X POST https://hooks.example.com/<key>/order?id=7 \
  -H 'Content-Type: application/json' -d '{"order": 7}'
```

What comes after the key is kept as the path, here `/order?id=7`.

| Setting | Default | |
| --- | --- | --- |
| Answer | `200`, `application/json` | Status from 200 to 599, type, and a body of up to 16,384 characters. It does not depend on your tunnel |
| Pass on to | nothing | The subdomain of one of your own tunnels |
| Keep requests | 7 days | 1, 7 or 30 days |
| Take requests | on | When off, the sender gets a 404 |

An administrator can turn webhooks off for [a client](/server/users#services) or for the whole server. Then the sender gets a 404 too, whatever this setting says.

The address cannot be changed later. If it leaks, delete the webhook and make a new one.

## Passing on

The sender gets the answer right away. The server then sends the same request, with its method, path, headers and body, to the tunnel. The website shows what the local service answered, or why it could not be reached.

If the tunnel was closed, open it and press **Send to the tunnel** on the kept request. Requests are not sent again by themselves.

## Limits

| | |
| --- | --- |
| Size of a request | 10 MB |
| Requests | 300 a minute for one webhook |
| Kept | The newest 1,000 requests and at most 100 MB for one webhook |
| Kept body | The first 1 MB. A longer request is passed on whole the first time, but cannot be sent again |
| Webhooks | 50 for one client |
| Waiting for the tunnel's answer | 30 seconds |

::: warning
Whoever knows the address can send requests to it. If the other service signs its requests, check the signature in your program.
:::
