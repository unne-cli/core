# Installing the CLI

Download the archive for your system from [GitHub Releases](https://github.com/unne-cli/core/releases) and unpack it.

| Archive | System |
| --- | --- |
| `unne-macos.tar.gz` | macOS, Apple silicon and Intel |
| `unne-windows.zip` | Windows 10 or newer, 64-bit |
| `unne-linux-x86_64.tar.gz` | Linux x86_64, any distribution |

The archive also holds `unns`, the server. You don't need it on a computer that only opens tunnels.

::: warning
The install scripts at `unne.site/cli/install` and `unne.site/server/install` install version 3.
:::

## macOS

```bash
tar -xzf unne-macos.tar.gz
cd unne-macos
xattr -c unne
sudo install -d /usr/local/bin
sudo install -m 755 unne /usr/local/bin/unne
```

`xattr -c` removes the mark that keeps macOS from running a downloaded program.

## Linux

```bash
tar -xzf unne-linux-x86_64.tar.gz
sudo install -m 755 unne-linux-x86_64/unne /usr/local/bin/unne
```

## Windows

Unpack `unne-windows.zip` and put `unne.exe` into a folder that is in `PATH`, or run it from its own folder as `.\unne`.

## Check

```bash
unne --version
```

Then [sign in](/cli/sign-in).

## Updating

Replace the program with the new one. If the background service is installed, run this from the new version:

```bash
unne service install
```

It updates the service and starts it again. The sign-in and the saved tunnels stay. `unne` does not check for new versions by itself.

## Removing

```bash
unne service uninstall
unne logout
```

Then delete the program and the [agent's folder](/cli/configuration#folder). Revoke the device under **My devices** on the website.
