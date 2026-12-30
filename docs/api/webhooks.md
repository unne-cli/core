# Webhooks

How they work is described in [Webhooks](/server/webhooks). The same requests exist twice:

- `/me/webhooks…` for the user's own webhooks;
- `/admin/webhooks…` for everyone's, only for administrators.

| Request | |
| --- | --- |
| `GET /me/webhooks`<br>`GET /admin/webhooks` | List of [Webhook](/api/objects#webhook) |
| `POST /me/webhooks`<br>`POST /admin/webhooks` | Add one. 201 and the Webhook |
| `GET /me/webhooks/{id}`<br>`GET /admin/webhooks/{id}` | One webhook |
| `PATCH /me/webhooks/{id}`<br>`PATCH /admin/webhooks/{id}` | Change it. The address stays |
| `DELETE /me/webhooks/{id}`<br>`DELETE /admin/webhooks/{id}` | Delete it with the requests it kept. 204 |

While [webhooks are off](/server/users#services) for the user, all of `/me/webhooks` gets 403. An administrator still sees, changes and deletes them, but adding one and sending a request to the tunnel get 409.

## Fields

| Field | Default | |
| --- | --- | --- |
| `name` | required | 1 to 64 characters |
| `enabled` | `true` | When `false`, the sender gets a 404 |
| `response_status` | `200` | 200 to 599 |
| `response_type` | `application/json` | Content type of the answer |
| `response_body` | `{"ok":true}` | Up to 16,384 characters |
| `forward_to` | `null` | Subdomain of one of the owner's tunnels. `null` only keeps requests |
| `keep_days` | `7` | 1, 7 or 30 |
| `user_id` | oneself | Whose webhook it is. Only at `POST /admin/webhooks` |

```bash
curl -b cookies.txt https://app.example.com/api/v1/me/webhooks \
  -H 'X-Unne-Request: 1' -H 'Content-Type: application/json' \
  -d '{"name": "Payments", "forward_to": "shop"}'
```

```json
{
  "id": "whk_29749zaw4r3g9xwk6qy7",
  "url": "https://hooks.example.com/qnmj7z34efi32xjxignu2xj4",
  "name": "Payments",
  "forward_to": "shop",
  "enabled": true,
  "response_status": 200,
  "response_type": "application/json",
  "response_body": "{\"ok\":true}",
  "keep_days": 7,
  "requests_today": 0,
  "last_request_at": null,
  "created_at": "2026-12-29T20:41:42.281Z",
  "user_id": "usr_b4qdzadgqxa53fnxwruy",
  "username": "anna"
}
```

## Kept requests

| Request | |
| --- | --- |
| `GET /me/webhooks/{id}/requests`<br>`GET /admin/webhooks/{id}/requests` | Newest first, in parts with `limit` and `cursor`. Without headers and body |
| `GET /me/webhooks/{id}/requests/{request_id}`<br>`GET /admin/webhooks/{id}/requests/{request_id}` | One [request](/api/objects#webhookrequest) with headers and body |
| `POST /me/webhooks/{id}/requests/{request_id}/forward`<br>`POST /admin/webhooks/{id}/requests/{request_id}/forward` | Send it to the tunnel again. Returns the request with the new result, or 409 if the tunnel is closed |
