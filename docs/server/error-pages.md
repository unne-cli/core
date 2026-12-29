# Pages for Visitors

## Warning page

Before the first visit to a tunnel a browser shows *You are about to open someone's tunnel* with a **Continue** button. It protects people from pages that pretend to be something else.

It is shown only when a person opens a page in a browser. Programs, API calls and requests made by the page itself pass. After **Continue** the browser does not ask again at this address for 7 days.

- An administrator turns it on or off for each client. For new clients it is on.
- A request with the header `X-Unne-Skip-Warning`, with any value, does not get it.

A change applies when the tunnel is opened the next time.

## Errors

| Status | Page | Why |
| --- | --- | --- |
| 404 | *Tunnel not found* | No tunnel is open at this address now |
| 502 | *Tunnel is not answering* | The computer behind the tunnel did not answer |
| 502 | *Nothing answers at localhost:3000 on this computer* | The computer is connected, but its local service is not running. The answer has the header `X-Unne-Error: upstream_unreachable` |

At a [webhook's](/server/webhooks) address:

| Status | Why |
| --- | --- |
| 404 | There is no such webhook, or it is off |
| 408 | The request took longer than 30 seconds to arrive |
| 413 | Longer than 10 MB |
| 429 | More than 300 requests in a minute |

These pages cannot be changed.
