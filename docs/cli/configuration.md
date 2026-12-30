# Files and Variables

`unne` has no configuration file to write. The sign-in and the saved tunnels are kept by the program itself.

## Folder

| System | Folder |
| --- | --- |
| macOS | `~/Library/Application Support/UNNE` |
| Windows | `%ProgramData%\UNNE` |
| Linux | `~/.config/unne` |

| File | What is in it |
| --- | --- |
| `agent.json` | The sign-in and the saved tunnels. Don't edit it while the agent runs |
| `agent.log` | The log of the service on macOS and Windows |
| `agent.sock` | The [local API](/api/agent) on macOS and Linux |

The folder is readable only by its user; on Windows, by the user who made it, administrators and the service. Copying it to another computer does not copy the sign-in. The saved tunnels do come along, and open after you sign in there.

## Variables

| Variable | |
| --- | --- |
| `UNNE_HOME` | Another folder instead of the usual one |
| `UNNE_PIPE` | Another name for the pipe of the local API on Windows |
| `UNNE_LOG` | How much the agent logs: `error`, `warn`, `info`, `debug` |

With different values of `UNNE_HOME` you can be signed in to two servers at once:

```bash
UNNE_HOME=~/unne-work unne login tunnels.example.org
UNNE_HOME=~/unne-work unne http 3000
```

## Network

The computer needs an outgoing connection to the server's port for agents, usually 8443 or 443. No incoming port is needed. Connecting through a SOCKS5 or HTTP proxy is not supported.
