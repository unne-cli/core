# Moving from Version 3

Version 4 is a rewrite. **Versions 3 and 4 do not talk to each other**: a version 3 client cannot connect to a version 4 server, and the other way round. Users, tokens, settings and reserved addresses are not carried over.

Version 3 keeps working as it is, and [its documentation](/v3/guide/) stays here.

::: warning Stay on version 3 for now if you need
- the desktop app on macOS or Linux, the `unne ui` page or the terminal dashboard;
- tunnels described in an `unne.yml` file;
- a connection through a SOCKS5 or HTTP proxy;
- the command line on Linux ARM or FreeBSD.

Version 4 does not have these.
:::

## Side by side

The version 4 server can run on the same machine as version 3. Give it its own folder, system user, database and ports, as in [Server installation](/server/installation). If version 3 already serves `*.example.com`, name the version 4 addresses one by one in nginx: an exact name wins over a wildcard.

Then move the computers one after another:

1. In version 3, stop its background service: `unne service uninstall`. If the app is installed: `unne app uninstall`.
2. [Install version 4](/cli/installation). Both programs are called `unne`, so check with `unne --version` which one runs.
3. Sign in with `unne login app.example.com`.
4. Add the tunnels again with `--background`.

## What changed

| Version 3 | Version 4 |
| --- | --- |
| `unne setup` with a server, a port and a token | `unne login <domain>` and a [code on the website](/cli/sign-in) |
| Tokens made by an administrator | No tokens to copy. Each computer signs in and becomes a device |
| `unne tcp 5432 --remote-port 20017` | `unne postgres --port 20017`, or `unne tcp 5432 --port 20017` |
| `unne.yml` and `unne start` | Tunnels saved one by one with `--background` |
| `unne check` | `unne status` |
| `unne domains` | **My tunnels** on the website |
| `--skip-warning` | The administrator turns the [warning page](/server/error-pages#warning-page) off for the client, or lets them use [`--skip-warning`](/cli/http-tunnels#without-the-warning-page) |
| `unne update` from GitHub | [`unne update`](/cli/installation#updating) from your own server |
| `unns setup`, `unns config`, `unns user`, `unns token` | `server.toml`, `unns admin` and the website |
| Admin panel on port 4041 | Website and API at one address, such as `https://app.example.com` |
| `config.yml` | [`server.toml`](/server/configuration) |
| API at `/api/…` | [API at `/api/v1/…`](/api/), with new paths and fields |
| `STATUS_UNNE_…` | [New error codes](/cli/error-codes) |

## New in version 4

- Tunnel types for gRPC, GraphQL, SSH, RDP, databases and Kubernetes, and [requests for access](/server/users#tunnel-types) to them.
- [Webhooks](/server/webhooks) that work while your computer is off.
- [Starting tunnels from the website](/cli/remote-control).
- [Protection of addresses](/server/addresses#protection), [notifications](/server/notifications) and [sign-in with an identity provider](/server/identity-provider).
- A [local API](/api/agent) for programs on the computer.
