# Pages for Visitors

When a tunnel cannot answer, the server shows the visitor a page of its own. It is in Russian, English or Uzbek, whichever the browser prefers. For other languages it is in the **Default language** from [**Settings**](/server/admin-panel#settings), which is Russian until you change it. It carries the server's name and colour, also from **Settings**. The texts cannot be changed.

## Warning page

Before the first visit to a tunnel a browser shows *You are opening someone else's site* with a **Go to the site** button. It protects people from pages that pretend to be something else.

It is shown only when a person opens a page in a browser. Programs, API calls and requests made by the page itself pass. After **Go to the site** the browser does not ask again at this address for 7 days.

- An administrator turns it on or off for each client. For new clients it is on.
- An administrator can let a client [leave it out](/cli/http-tunnels#without-the-warning-page) for a tunnel of their own.
- A request with the header `X-Unne-Skip-Warning`, with any value, does not get it.

A change by the administrator applies at once, also to open tunnels. If you take back the client's right to leave the page out, their tunnels stay open and show it again.

## Errors

Each page has a code at the bottom, so that a visitor can tell you what they saw.

| Status | Code | Page | Why |
| --- | --- | --- | --- |
| 404 | `TUNNEL_NOT_FOUND` | *There is nothing at this address* | No tunnel is open here, and nobody has [reserved](/server/addresses) the address |
| 404 | `TUNNEL_OFFLINE` | *The site is offline right now* | The address is reserved, but its tunnel is closed |
| 404 | `TRAFFIC_LIMIT` | *The site is temporarily unavailable* | The address is reserved, and its owner has used up their traffic |
| 502 | `TUNNEL_OFFLINE` | *The site is offline right now* | The tunnel is open, but the computer behind it did not answer |
| 502 | `UPSTREAM_UNAVAILABLE` | *The service on that computer is not answering* | The computer is connected, but its local service is not running |
| 401 | `PASSWORD_REQUIRED` | *Password needed* | The address is [protected](/server/addresses#protection) with a password |
| 403 | `ACCESS_DENIED` | *No access* | The address is closed to the visitor's network |
| 429 | `TOO_MANY_REQUESTS` | *Too many requests* | More requests than the address allows. Try again in a minute |

When the local service is not running, the answer has the header `X-Unne-Error: upstream_unreachable`. Programs get one line of plain text instead of the page, such as `Nothing answers at localhost:3000 on this computer.`

At a [webhook's](/server/webhooks) address:

| Status | Code | Why |
| --- | --- | --- |
| 404 | `WEBHOOK_NOT_FOUND` | There is no such webhook, or it is off, or webhooks are off for its owner |
| 408 | `REQUEST_TIMEOUT` | The request took longer than 30 seconds to arrive |
| 413 | `BODY_TOO_LONG` | Longer than 10 MB |
| 429 | `TOO_MANY_REQUESTS` | More than 300 requests in a minute |
| 500 | `SERVER_ERROR` | A fault on the server |
