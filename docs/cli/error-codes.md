# Errors

`unne` prints the reason in words. The codes below appear in `unne status --json` and in the [local API](/api/agent).

## From the server

| Code | Meaning | What happens next |
| --- | --- | --- |
| `invalid_token` | The sign-in is unknown or was revoked | Stops. Run `unne login` |
| `wrong_device` | The sign-in belongs to another computer | Stops. Run `unne login` here |
| `account_disabled` | An administrator turned the account off | Tries again every minute |
| `device_limit` | Too many devices of the account are online | Tries again every minute |
| `tunnel_limit` | The account has too many open tunnels | Tries again every minute |
| `traffic_limit` | The traffic for this period is used up | Tries again every minute |
| `protocol_not_allowed` | The account may not open this type of tunnel | Tries again every minute |
| `tunnels_off` | An administrator turned tunnels off for the account or the whole server | Tries again every minute |
| `warning_required` | The account may not leave out the [warning page](/cli/http-tunnels#without-the-warning-page) | Tries again every minute. Start the tunnel without `--skip-warning` |
| `address_in_use` | Another device uses the address | Tries again every 5 seconds |
| `address_reserved` | The address is reserved for someone else | Tries again every minute |
| `address_not_allowed` | The account may use only [reserved addresses](/server/users#own-addresses) and those that the server picks | Tries again every minute. Leave out `--subdomain` or `--port` |
| `address_invalid` | Not a valid name, or a port outside the server's range | Stops. Choose another address |
| `no_free_address` | The server has no free port left | Tries again every 30 seconds |
| `displaced` | This computer opened the same address again elsewhere | Stops |
| `session_expired` | The tunnel was open as long as the [account allows](/server/users#limits) | Stops. Start it again with `unne start` |
| `closed_by_admin` | The tunnel was closed on the website | Stops. Start it again with `unne start` |
| `unsupported_protocol` | The server does not support this version | Tries again every 10 minutes. Update `unne` or the server |
| `shutting_down` | The server is restarting | Tries again after a second |
| `bad_request`, `internal` | A fault in the program or on the server | Tries again |

When an administrator changes the account, refused tunnels are tried again at once.

## While signing in

| Code | Meaning |
| --- | --- |
| `server_unreachable` | No version 4 server answers there. Check the domain, the network and the certificate |
| `login_denied` | Someone pressed **Do not connect** on the website |
| `login_expired` | The code was not typed within 10 minutes. Run `unne login` again |

## While updating

| Code | Meaning |
| --- | --- |
| `server_unreachable` | The server did not answer, or the download broke off |
| `signature` | The release is not signed by UNNE |
| `checksum` | The file is not the one that the release names |
| `disk` | No space, or a file could not be written |
| `install_failed` | The installation reported an error |
| `rolled_back` | The new version did not start, and the old one is back |

## Common messages

**`The background agent is not running`**: `status`, `start`, `stop`, `rm`, `remote-control` and `--background` need it. Run `unne service install`.

**`There is already a tunnel named …`**: choose another name with `--name`, or delete the old one with `unne rm`.

**Visitors see *The service on that computer is not answering*, or a program gets `Nothing answers at localhost:3000 on this computer.`**: the tunnel works, but the local service does not. Check that it runs and that the port is right. Other pages are described in [Pages for visitors](/server/error-pages).
