# Objects

Fields of what the [server API](/api/) returns. "Or `null`" means that the value can be missing.

## Tunnel types

| Value | Address |
| --- | --- |
| `http`, `websocket`, `graphql`, `grpc`, `kubernetes` | Subdomain |
| `tcp`, `ssh`, `rdp`, `postgres`, `mysql`, `oracle`, `redis` | Port |

Later versions can add types. Show one you don't know by its name.

## User

| Field | |
| --- | --- |
| `id`, `username` | |
| `email` | Or `null` |
| `role` | `client` or `admin` |
| `enabled` | |
| `tunnels_enabled`, `webhooks_enabled` | [Services](/server/users#services). In `/me`, whether the user has the service now; in `/admin/users`, the switch of this user |
| `protocols` | Allowed tunnel types. In `/me` empty while tunnels are off |
| `requestable_protocols` | Types the user sees as closed and can ask for |
| `hidden_protocols` | Types the user does not see. Only for administrators |
| `max_tunnels`, `max_devices`, `traffic_limit`, `max_session_minutes` | `0` means no limit |
| `traffic_period` | `day`, `month` or `quarter` |
| `traffic_used` | Bytes in the current period |
| `warning_page` | |
| `warning_choice` | Whether the user may open tunnels without the warning page. `false` while `warning_page` is off |
| `custom_subdomain`, `custom_port` | Whether the user may choose any free one |
| `auto_reserved` | Only in the answer to adding a user: `subdomains` and `ports` that were reserved, `missing_subdomains` and `missing_ports` that could not be |
| `locale` | `ru`, `en` or `uz` |
| `has_password` | |
| `oidc_linked` | Whether the user signs in with the [identity provider](/server/identity-provider) |
| `tunnels_open`, `devices`, `devices_online` | Numbers |
| `created_at` | |
| `last_seen_at` | Or `null` |

## Device

| Field | |
| --- | --- |
| `id`, `user_id`, `name` | |
| `os`, `version`, `ip` | As last seen, or `null` |
| `online` | |
| `remote_control` | Whether the computer takes [commands from the website](/cli/remote-control) |
| `created_at` | |
| `last_seen_at` | Or `null` |

## Tunnel

An open tunnel.

```json
{
  "id": "tun_psi2wsyk5iyfd9vs58a7",
  "name": "shop",
  "proto": "http",
  "url": "https://shop.example.com",
  "user_id": "usr_b4qdzadgqxa53fnxwruy",
  "username": "anna",
  "device_id": "dev_7g3emrbgaryvdmkdetkz",
  "device_name": "anna-macbook",
  "opened_at": "2026-12-29T20:41:22.764Z",
  "bytes_in": 162,
  "bytes_out": 1536,
  "connections": 0
}
```

`url` of a port tunnel looks like `tcp://app.example.com:20017`, and of a WebSocket tunnel like `wss://chat.example.com`. Bytes are counted since the tunnel was opened, and `connections` are those open now.

## SavedTunnel

A tunnel saved on a computer, open or not.

| Field | |
| --- | --- |
| `id` | Unique on its computer |
| `device_id`, `device_name`, `device_online` | The computer |
| `remote_control` | Whether the computer takes commands from the website |
| `name`, `proto`, `upstream` | |
| `subdomain`, `remote_port` | Or `null` |
| `skip_warning` | Who gets no [warning page](/cli/http-tunnels#without-the-warning-page): a list of `browser` and `api`. Without `warning_choice` the page is shown all the same |
| `enabled` | Whether it should be open |
| `state` | `stopped`, `opening`, `online` or `failed`. `opening` also when the computer is offline and will open it later |
| `url`, `error` | Or `null` |
| `tunnel_id` | Id in `/me/tunnels` while it is open, or `null` |
| `waiting` | The Command that waits for the computer, or `null` |

A tunnel that still waits to be made is listed too, with the id of its command.

## Command

| Field | |
| --- | --- |
| `id`, `device_id` | |
| `action` | `create`, `start`, `stop` or `delete` |
| `tunnel_id` | `null` until a new tunnel is made |
| `status` | `waiting`, `done`, `failed` or `expired` |
| `error` | Or `null` |
| `created_at`, `expires_at` | It expires after 7 days |

## Address

| Field | |
| --- | --- |
| `id`, `user_id`, `username` | |
| `subdomain`, `port` | One of them is `null` |
| `in_use` | Whether a tunnel is open there now |
| `created_at` | |

## Protection

| Field | |
| --- | --- |
| `basic_auth` | `{"username": …}` or `null`. The password is never returned |
| `allow_ips` | Addresses and networks. Empty means everyone |
| `requests_per_minute` | For one IP address. `0` means no limit |

## Recipient

| Field | |
| --- | --- |
| `id`, `name` | |
| `kind` | `telegram` or `webhook` |
| `target` | The chat, or the host and path of the address |
| `events` | [Which events](/api/admin#notifications) |
| `last_at` | When it was last told, or `null` |
| `last_error` | Why the last try failed, or `null` |

## AccessRequest

| Field | |
| --- | --- |
| `id`, `user_id`, `username` | |
| `protocol` | |
| `reason` | Of the client, or `null` |
| `status` | `waiting`, `approved` or `denied` |
| `answer` | Of the administrator, or `null` |
| `created_at` | |
| `decided_at` | Or `null` |

## Webhook

The [fields you can set](/api/webhooks#fields), and:

| Field | |
| --- | --- |
| `id`, `user_id`, `username` | |
| `url` | The address that takes requests |
| `available` | `false` while webhooks are off for the owner or the whole server. Then it takes no requests, whatever `enabled` says |
| `requests_today` | |
| `last_request_at` | Or `null` |
| `created_at` | |

## WebhookRequest

```json
{
  "id": "1",
  "at": "2026-12-29T20:41:42.319Z",
  "method": "POST",
  "path": "/order?id=7",
  "ip": "203.0.113.7",
  "size": 11,
  "answered": 200,
  "forwarded": {"at": "2026-12-29T20:41:42.330Z", "status": 200, "duration_ms": 38, "error": null},
  "headers": [["content-type", "application/json"]],
  "body": {"base64": "eyJvcmRlciI6N30=", "truncated": false}
}
```

| Field | |
| --- | --- |
| `path` | What came after the key, with the query |
| `answered` | The status sent back |
| `forwarded` | The last try to pass it on, or `null`. `status` is `null` when the local service did not answer, and `error` says why |
| `headers`, `body` | Only when you ask for one request. `truncated`: the body was longer than 1 MB |
