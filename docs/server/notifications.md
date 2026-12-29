# Notifications

The server can tell you about events in Telegram or with a request to your own address. Open **Settings** on the website, then **Notifications**, and press **Add a recipient**. Send a test before you save.

## Events

| Event | When |
| --- | --- |
| A tunnel opened or closed | A break shorter than a minute is not reported, and neither are tunnels that open in the first two minutes after the server starts |
| A device lost its connection | It has been away for a minute |
| A client used 90% of the traffic | Once, when the client gets there |
| A new access request | A client asks for a [tunnel type](/server/users#requests) |
| The certificate expires soon | Every day during the last 14 days |

Messages are in the language that the administrator who added the recipient uses on the website.

If a message does not arrive, the server tries once more after 10 seconds. The list of recipients shows the last error.

## Telegram

1. Make a bot with [@BotFather](https://t.me/BotFather) and copy its token.
2. Add the bot to the chat, or write to it first if it should write to you.
3. Enter the token and the chat ID.

## Your own address

The address must start with `https://`. Each event is a `POST` with JSON:

```json
{
  "event": "device_offline",
  "at": "2026-12-29T20:41:42.268Z",
  "server": "UNNE",
  "text": "anna-macbook is offline\nanna",
  "data": {"username": "anna", "device_name": "anna-macbook"}
}
```

| `event` | `data` |
| --- | --- |
| `tunnel` | `state` (`opened` or `closed`), `url`, `username`, `device_name` |
| `device_offline` | `username`, `device_name` |
| `traffic_90` | `username`, `traffic_used`, `traffic_limit` in bytes |
| `access_request` | `username`, `protocol`, `reason` or `null` |
| `certificate_expiring` | `expires_at` |
| `test` | Empty |

Answer with any 2xx status within 10 seconds. Redirects are not followed.

If you set a **signing key**, each request has the header `X-Unne-Signature: sha256=…`: the HMAC-SHA256 of the body with this key, in hex. Compare it before you trust the request.
