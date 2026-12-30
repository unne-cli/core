# Server API

The website of the server is a client of this API, so everything the website does can be done here too. The base address is that of the website:

```
https://app.example.com/api/v1
```

Requests and answers are JSON.

| Page | |
| --- | --- |
| [Account and tunnels](/api/account) | `/me/…`: what a signed-in user does with their own things |
| [Webhooks](/api/webhooks) | `/me/webhooks` and `/admin/webhooks` |
| [Administration](/api/admin) | `/admin/…`: clients, tunnels, addresses, notifications, settings |
| [Objects](/api/objects) | Fields of what the API returns |
| [Local agent API](/api/agent) | Another API, on the client's computer |

::: warning There are no API keys yet
A script signs in with a username and a password and keeps the cookie, as shown below. For administration make a separate administrator for it, so that the activity log shows who did what.
:::

## Signing in

```bash
curl -c cookies.txt https://app.example.com/api/v1/auth/login \
  -H 'X-Unne-Request: 1' -H 'Content-Type: application/json' \
  -d '{"username": "robot", "password": "…"}'

curl -b cookies.txt https://app.example.com/api/v1/admin/tunnels
```

- The cookie is `__Host-unne`. It lives for 14 days.
- **Every request that changes something** needs the header `X-Unne-Request: 1`. Without it the answer is 403. If there is an `Origin` header, it must be the address of the website.
- Wrong passwords are limited: 10 for a name from one IP address and 100 for one IP address in 15 minutes. Then the answer is 429.

### `POST /auth/login`

Body: `username`, `password`. Returns a [User](/api/objects#user) and sets the cookie.

| Status | |
| --- | --- |
| 401 | Wrong username or password |
| 403 | The account is off, or password sign-in is off |
| 429 | Too many tries |

### `POST /auth/logout`

Ends the session. Returns 204.

### With the identity provider

These are for a browser, not for a script. A server without a [provider](/server/identity-provider) answers 404.

| Request | |
| --- | --- |
| `GET /auth/oidc/start` | Sends the browser to the provider. `return_to` is a path on the website to open afterwards |
| `GET /auth/oidc/callback` | The provider sends the browser back here. Sets the cookie for one day and opens `return_to`. If it fails, opens `/login?error=…` with `not_allowed`, `disabled` or `provider` |

### With a device token

Some `/me` paths also take the sign-in of a computer: `Authorization: Bearer <token>` together with `X-Unne-Device-Key: <key>`. Both belong to the [agent](/guide/architecture#the-agent) and work only on its computer. On the computer itself the [local API](/api/agent) is simpler. Paths that need a browser session are marked.

## About the server

### `GET /server`

Needs no sign-in.

```json
{
  "name": "UNNE",
  "version": "4.1.0",
  "base_domain": "example.com",
  "tcp_host": "app.example.com",
  "agent_address": "app.example.com:8443",
  "password_login": true,
  "oidc": {"name": "Company ID"},
  "features": ["tunnels", "webhooks", "access", "remote_start", "protection", "notifications", "updates"],
  "release": null,
  "accent_color": null,
  "accent_gradient": true,
  "default_locale": "ru"
}
```

| Field | |
| --- | --- |
| `base_domain` | A tunnel with a name is at `<name>.<base_domain>` |
| `tcp_host` | A tunnel with a port is at `<tcp_host>:<port>` |
| `agent_address` | Where computers connect |
| `features` | Parts that this server has. Check here before you use them. `tunnels` and `webhooks` are missing while they are [off](/server/users#services) for the whole server |
| `default_locale` | `ru`, `en` or `uz`: the language for browsers that ask for none of these |
| `release` | The [programs this server hands out](#programs-for-download), or `null` |
| `oidc` | The [identity provider](/server/identity-provider), or `null` |

### Programs for download

`release` in the answer above, when the server [hands out a release](/server/updates):

```json
{
  "version": "4.1.0",
  "published_at": "2027-01-15T10:00:00Z",
  "notes": {"ru": "", "en": "Fixes"},
  "files": [
    {
      "kind": "cli",
      "os": "windows",
      "arch": "x86_64",
      "name": "unne-cli-4.1.0-windows-x86_64.exe",
      "size": 9437184,
      "sha256": "…",
      "url": "/updates/unne-cli-4.1.0-windows-x86_64.exe"
    }
  ]
}
```

`kind` is `app` (the desktop app) or `cli`. `os` is `macos`, `windows` or `linux`. `arch` is `x86_64`, `aarch64` or `universal`. `url` is a path on the website. The signed list itself is at `/updates/release.json`, and its Ed25519 signature in base64 at `/updates/release.sig`.

## Signing in a device

This is what `unne login` does. A program of your own that speaks to the server as a device can do the same.

### `POST /device/code`

Needs no sign-in. Body: `device_name`, and optionally `os`.

```json
{
  "device_code": "login_…",
  "user_code": "K7QM-4XWP",
  "verification_url": "https://app.example.com/activate",
  "expires_in": 600,
  "interval": 2
}
```

Show `user_code` and `verification_url` to the person. Keep `device_code` to yourself.

### `POST /device/token`

Needs no sign-in. Body: `device_code`. Ask every `interval` seconds. Returns `status`: `pending`, `approved`, `denied` or `expired`. With `approved` comes `token`, once.

### On the website

These need a browser session. `{user_code}` is the code the person typed.

| Request | |
| --- | --- |
| `GET /device/requests/{user_code}` | What is asking: `device_name`, `os`, `ip`, `created_at`. 404 if the code is unknown or expired |
| `POST /device/requests/{user_code}/approve` | Let the device in as the signed-in user. 204 |
| `POST /device/requests/{user_code}/deny` | Refuse. 204 |

## Conventions

- Times are RFC 3339 in UTC. Sizes are in bytes. Ids are text; don't read anything into them.
- For limits `0` means no limit.
- `PATCH` changes only the fields you send.
- Long lists take `limit` (1 to 200, by default 50) and `cursor`, and return `items` and `next_cursor`. Send `next_cursor` as `cursor` to get the next part; `null` means the end. Other lists return only `items`, whole.
- New fields can appear at any time. Ignore those you don't know.

## Errors

```json
{"error": {"code": "invalid", "field": "username", "message": "2 to 32 characters: a-z, 0-9, dot, dash, underscore"}}
```

`field` is there when one field is to blame. Rely on `code`; the text can change.

| Code | Status | |
| --- | --- | --- |
| `unauthorized` | 401 | Sign in first |
| `forbidden` | 403 | Not allowed, or `X-Unne-Request` is missing |
| `not_found` | 404 | No such thing, or it is not yours |
| `conflict` | 409 | Taken already, or not possible in this state |
| `invalid` | 422 | A mistake in the body |
| `rate_limited` | 429 | Wait as many seconds as `Retry-After` says |
| `internal` | 500 | Server error |
