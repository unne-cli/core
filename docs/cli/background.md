# Background Tunnels

A tunnel started in a terminal closes with it. The background agent keeps tunnels open without a terminal, from the moment the computer starts.

## 1. Install the service

```bash
unne service install
```

On macOS and Linux run it **without** `sudo`: it asks for the password itself. On Windows use a terminal opened as administrator. With the [desktop app](/app/) skip this step, because the app has installed the service.

| System | Service | Runs as |
| --- | --- | --- |
| macOS | LaunchDaemon `site.unne.agent` | The user who installed it |
| Windows | Service `UnneAgent` | `LocalService` |
| Linux | systemd unit `unne-agent.service` | The user who installed it |

It starts with the computer, before anyone signs in, and is started again if it stops. On a Mac with FileVault the disk must be unlocked first.

The service keeps working when you delete the download. On macOS and Linux a program in your home folder is first copied to `/usr/local/lib/unne`. On Windows a program outside of `Program Files` is copied to `%ProgramFiles%\UNNE\agent`.

## 2. Save tunnels

Add `--background` to any tunnel command:

```bash
unne http 3000 --subdomain shop --background
unne postgres --background --name main-db
```

```
Saved as shop. It stays open in the background and comes back after a reboot.
  shop                 https://shop.example.com -> localhost:3000
```

Without `--name` the tunnel is named after its subdomain, or after its type and port, such as `postgres-5432`.

## 3. Manage them

```bash
unne status
```

```
Online: anna at app.example.com:8443

  shop                 https://shop.example.com -> localhost:3000
  main-db              stopped
```

```bash
unne stop shop      # stays saved, also stays stopped after a restart
unne start shop
unne rm shop        # deletes it
```

For scripts there is `unne status --json`. Its fields are described in the [local API](/api/agent#types).

To change a saved tunnel, delete it and add it again.

## If something is wrong

The agent keeps trying when the server or the network is away, and `unne status` shows the reason. See [Errors](/cli/error-codes).

The log:

| System | Where |
| --- | --- |
| macOS | `~/Library/Application Support/UNNE/agent.log` |
| Windows | `%ProgramData%\UNNE\agent.log` |
| Linux | `journalctl -u unne-agent` |

## Without a service

`unne agent` runs the same background agent in a terminal, for example in a container. `UNNE_LOG=debug` makes it say more.

The service can also [update UNNE](/cli/installation#updating) without asking for a password.

## Removing the service

On a Windows computer with the [desktop app](/app/) don't do this: the service belongs to the app. Remove the app instead. From version 4.1.1 a separate `unne` refuses to install or remove the service there. Versions 4.0.1 and 4.1.0 do not refuse, and can damage the app: if that happened, run its installer again.

```bash
unne service uninstall
```

The saved tunnels stay in the agent's folder and open again when the service is installed again.
