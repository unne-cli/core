# Account and Tunnels

What a signed-in user does with their own things. An administrator has all of this too. How to sign in is described in [Server API](/api/).

## Account

| Request | |
| --- | --- |
| `GET /me` | The signed-in [User](/api/objects#user), without `hidden_protocols` |
| `PATCH /me` | Change the language: `locale` is `ru`, `en` or `uz`. Browser session only |
| `POST /me/password` | Change the password: `current` and `new`, at least 10 characters. Signs out other browsers. 204. Browser session only |

## Devices

Browser session only.

| Request | |
| --- | --- |
| `GET /me/devices` | List of [Device](/api/objects#device) |
| `DELETE /me/devices/{id}` | Revoke. Its connection ends at once. 204 |

## Open tunnels

| Request | |
| --- | --- |
| `GET /me/tunnels` | Own open tunnels, a list of [Tunnel](/api/objects#tunnel) |
| `DELETE /me/tunnels/{id}` | Close. The computer does not open it again by itself. 204 |
| `GET /me/addresses` | Addresses reserved for the user, a list of [Address](/api/objects#address) |

## Protection of an address

[Who may open](/server/addresses#protection) a reserved address of the user.

| Request | |
| --- | --- |
| `GET /me/addresses/{id}/protection` | The [Protection](/api/objects#protection) |
| `PUT /me/addresses/{id}/protection` | Replace all the rules. They apply at once |

```json
{
  "basic_auth": {"username": "guest", "password": "…"},
  "allow_ips": ["203.0.113.0/24"],
  "requests_per_minute": 120
}
```

All three fields are required. `basic_auth: null`, an empty `allow_ips` and `requests_per_minute: 0` turn a rule off. Leave out `password` to keep the old one. A mistake, or `basic_auth` for a port, gets 422.

## Traffic

### `GET /me/traffic`

| Parameter | Default | |
| --- | --- | --- |
| `from` | 30 days ago | Time |
| `to` | now | Time |
| `step` | `day` | `hour` or `day` |
| `utc_offset` | `0` | Minutes east of UTC, from -840 to 840: where a day begins. 300 for Tashkent |

```json
{
  "bytes_in": 162,
  "bytes_out": 1536,
  "points": [{"at": "2026-12-29T20:00:00.000Z", "bytes_in": 162, "bytes_out": 1536}]
}
```

`bytes_in` is from visitors to the local service. Steps without traffic are left out.

## Tunnels on own computers

[Tunnels from the website](/cli/remote-control) in the API. The computer must allow it, or the answer is 409. All paths except the first need a browser session.

### `GET /me/saved-tunnels`

A list of [SavedTunnel](/api/objects#savedtunnel) from all own computers, also from those that are offline: the server keeps their last report. Tunnels that a terminal holds open are only in `/me/tunnels`.

### `POST /me/devices/{id}/tunnels`

Save a tunnel on that computer and open it.

```json
{"proto": "http", "upstream": "localhost:3000", "subdomain": "shop"}
```

| Field | |
| --- | --- |
| `proto` | Required. One of the [tunnel types](/api/objects#tunnel-types) |
| `upstream` | Required. The address on that computer |
| `name` | Up to 64 characters. If the computer has a tunnel with this name, it adds a number |
| `subdomain` | For types with a [subdomain](/api/objects#tunnel-types). Without it the server picks one |
| `remote_port` | For the other types. The same |
| `skip_warning` | For types with a subdomain: a list of `browser` and `api`, who gets no [warning page](/cli/http-tunnels#without-the-warning-page). Needs `warning_choice` in the [User](/api/objects#user), else 422 |

Returns 202 and a [Command](/api/objects#command). A 409 with `field` means that the address is taken. A 422 for `subdomain` or `remote_port` can also mean that the user may not choose addresses. While [tunnels are off](/server/users#services), adding and starting get 403.

### Other commands

All return 202 and a [Command](/api/objects#command).

| Request | |
| --- | --- |
| `POST /me/devices/{id}/tunnels/{tunnel_id}/start` | Open |
| `POST /me/devices/{id}/tunnels/{tunnel_id}/stop` | Close and keep it saved |
| `DELETE /me/devices/{id}/tunnels/{tunnel_id}` | Delete it on the computer |

At most 50 commands can wait for one computer. Then the answer is 429.

### What became of a command

| Request | |
| --- | --- |
| `GET /me/commands/{id}` | The [Command](/api/objects#command) with its `status` |
| `DELETE /me/commands/{id}` | Cancel it while the computer is offline. 204, or 409 if the computer has it already |

A command is `done` when the tunnel is open, and `failed` when it could not be opened or saved. It waits for an offline computer for 7 days, then it is `expired`.

## Asking for a tunnel type

| Request | |
| --- | --- |
| `GET /me/access-requests` | Own requests, a list of [AccessRequest](/api/objects#accessrequest) |
| `POST /me/access-requests` | Ask: `protocol`, and optionally `reason` of up to 300 characters. 201 |

You can ask only for types in the user's `requestable_protocols`; anything else gets 422. A second request for the same type gets 409 while the first one waits.
