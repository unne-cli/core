# Administration

Only for users with the role `admin`, and only with a browser session: a device token does not work here. How to sign in is described in [Server API](/api/). Webhooks have [a page of their own](/api/webhooks).

Every change is written to the [activity log](#activity-log).

## Overview

### `GET /admin/overview`

```json
{
  "users": 3,
  "devices_online": 1,
  "tunnels_open": 1,
  "bytes_in_today": 162,
  "bytes_out_today": 1536,
  "started_at": "2026-12-29T20:41:18.704Z",
  "version": "4.1.1",
  "certificate": {"source": "file", "expires_at": "2027-03-01T00:00:00.000Z"}
}
```

`certificate.source` is `file` or `self_signed`. Today is counted in UTC.

## Clients

| Request | |
| --- | --- |
| `GET /admin/users` | [Users](/api/objects#user) in parts with `limit` and `cursor`. `q` finds a part of a username or an email |
| `POST /admin/users` | Add one. `username` is required. 201 |
| `GET /admin/users/{id}` | One user |
| `PATCH /admin/users/{id}` | Change one |
| `DELETE /admin/users/{id}` | Delete with devices, addresses and webhooks. Connections end at once. 204 |

| Field | Default | |
| --- | --- | --- |
| `username` | required | 2 to 32 characters: `a–z`, `0–9`, dot, dash, underscore; starts with a letter or a digit |
| `password` | none | 10 to 200 characters. Leave it out for a user of the [identity provider](/server/identity-provider). A new one signs the user out of the website |
| `email` | `null` | |
| `role` | `client` | `client` or `admin`. 422 if the identity provider decides it |
| `enabled` | `true` | `false` ends connections and sessions at once |
| `tunnels_enabled`, `webhooks_enabled` | `true` | [Services](/server/users#services) of this user |
| `protocols` | from settings | [Types](/api/objects#tunnel-types) that are allowed |
| `hidden_protocols` | from settings | Types the user does not see. One type cannot be in both lists; if you send only one list, it wins |
| `max_tunnels` | from settings | Open tunnels at once |
| `max_devices` | from settings | Devices online at once |
| `traffic_limit` | from settings | Bytes for each period, both directions together |
| `traffic_period` | `month` | `day`, `month` or `quarter` |
| `max_session_minutes` | from settings | How long one tunnel may stay open |
| `custom_subdomain`, `custom_port` | from settings | Whether the user may choose any free one. `false` closes tunnels at other addresses at once |
| `warning_page` | from settings | Show the [warning page](/server/error-pages#warning-page) |
| `warning_choice` | `false` | Let the user open tunnels without it |

```bash
curl -b cookies.txt https://app.example.com/api/v1/admin/users \
  -H 'X-Unne-Request: 1' -H 'Content-Type: application/json' \
  -d '{"username": "anna", "password": "…", "max_tunnels": 5}'
```

The answer to adding a user has `auto_reserved`: the addresses [reserved for new clients](/server/addresses#reserve-for-new-clients), and how many are missing.

A 409 with `field: "username"` means that the name is taken. A 409 without it means that this is the last administrator with access, who cannot be turned off, deleted or made a client.

## Devices

| Request | |
| --- | --- |
| `GET /admin/users/{id}/devices` | The user's [devices](/api/objects#device) |
| `DELETE /admin/devices/{id}` | Revoke. The connection ends at once. 204 |

## Tunnels

| Request | |
| --- | --- |
| `GET /admin/tunnels` | All open [tunnels](/api/objects#tunnel) |
| `DELETE /admin/tunnels/{id}` | Close. The computer does not open it again by itself. 204 |

## Reserved addresses

| Request | |
| --- | --- |
| `GET /admin/addresses` | All reserved [addresses](/api/objects#address) |
| `POST /admin/addresses` | Reserve: `user_id` and either `subdomain` or `port`. 201, or 409 if it is reserved already |
| `DELETE /admin/addresses/{id}` | Release. 204 |
| `GET /admin/addresses/{id}/protection` | [Who may open it](/api/account#protection-of-an-address) |
| `PUT /admin/addresses/{id}/protection` | Replace the rules, as the owner does |

## Requests for tunnel types

| Request | |
| --- | --- |
| `GET /admin/access-requests` | [Requests](/api/objects#accessrequest), newest first. `status` is `waiting`, `approved` or `denied` |
| `POST /admin/access-requests/{id}/approve` | Allow the type to the user. 204 |
| `POST /admin/access-requests/{id}/deny` | Refuse, optionally with `answer` of up to 300 characters. 204 |

A request that is decided already gets 409.

## Traffic

### `GET /admin/traffic`

The same as [`GET /me/traffic`](/api/account#traffic), for everyone together, or for one user with `user_id`.

## Notifications

Who is told about [events](/server/notifications). At most 50 recipients.

| Request | |
| --- | --- |
| `GET /admin/notifications` | List of [Recipient](/api/objects#recipient) |
| `POST /admin/notifications` | Add one. 201 |
| `PATCH /admin/notifications/{id}` | Change one. `kind` stays |
| `DELETE /admin/notifications/{id}` | Delete. 204 |
| `POST /admin/notifications/test` | Send a test with the fields in the body, without saving them. Returns `ok` and `error` |

| Field | |
| --- | --- |
| `name` | 1 to 64 characters |
| `kind` | `telegram` or `webhook` |
| `bot_token`, `chat_id` | For `telegram`, both required |
| `url` | For `webhook`, required. Starts with `https://` |
| `secret` | For `webhook`, optional: the [signing key](/server/notifications#your-own-address) |
| `events` | At least one of `tunnel`, `device_offline`, `traffic_90`, `access_request`, `certificate_expiring` |

`bot_token` and `secret` are never returned.

## Settings

| Request | |
| --- | --- |
| `GET /admin/settings` | All settings |
| `PATCH /admin/settings` | Change some. They apply at once |

| Field | |
| --- | --- |
| `name` | Name of this installation, 1 to 40 characters |
| `accent_color` | Such as `#0029cc`, or `null` for the usual look |
| `accent_gradient` | Gradient instead of a flat colour |
| `default_locale` | `ru`, `en` or `uz`: for browsers that ask for none of these, and for new accounts |
| `tunnels_enabled`, `webhooks_enabled` | [Services](/server/users#services) for the whole server |
| `protocols` | [Types](/api/objects#tunnel-types) that work on this server at all |
| `password_login` | When `false`, only administrators can use a password |
| `reserved_names` | Subdomains nobody can take |
| `subdomain_format` | [Names that the server makes up](/server/addresses#addresses-that-the-server-makes-up): `random`, `words`, `ulid` or `uuid` |
| `auto_reserve_subdomains`, `auto_reserve_ports` | How many addresses are reserved for each new user, 0 to 50 |
| `tcp_ports` | `first`, `last` and how many are `free`. Read only: the range is in [`server.toml`](/server/configuration#tcp) |
| `default_protocols`, `default_hidden_protocols`, `default_max_tunnels`, `default_max_devices`, `default_traffic_limit`, `default_warning_page`, `default_max_session_minutes`, `default_custom_subdomain`, `default_custom_port` | What a new user gets |

## Activity log

### `GET /admin/audit`

Newest first, in parts with `limit` and `cursor`.

```json
{
  "items": [
    {
      "id": "3",
      "at": "2026-12-29T20:41:42.268Z",
      "actor": "admin",
      "action": "address.reserve",
      "target_type": "address",
      "target_id": "adr_86prfc22rwcmhdfmmrr3",
      "target": "anna",
      "target_user": "anna",
      "ip": "203.0.113.7"
    }
  ],
  "next_cursor": null
}
```

`actor` is a username. `target` is a readable name, and `target_user` is its owner. The thing behind `target_id` may be deleted by now.

Actions: `auth.login` (administrators only), `user.create`, `user.update`, `user.delete`, `device.revoke`, `device.copied`, `tunnel.close`, `address.reserve`, `address.release`, `address.protect`, `settings.update`, `access_request.approve`, `access_request.deny`, `webhook.create`, `webhook.update`, `webhook.delete`, `recipient.create`, `recipient.update`, `recipient.delete`, `remote.create`, `remote.start`, `remote.stop`, `remote.delete`.

## Live updates

### `GET /admin/events`

Server-Sent Events.

| Event | Data |
| --- | --- |
| `tunnel.opened`, `tunnel.closed` | A [Tunnel](/api/objects#tunnel) |
| `device.online`, `device.offline` | A [Device](/api/objects#device) |
| `resync` | `{}`. Some events were lost: load the lists again |

```bash
curl -N -b cookies.txt https://app.example.com/api/v1/admin/events
```

A comment line comes every 15 seconds when nothing happens.
