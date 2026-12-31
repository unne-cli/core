# Installing the CLI

Download the archive for your system and unpack it. For a window instead of a terminal there is the [desktop app](/app/) for Windows.

| Archive | System |
| --- | --- |
| [unne-windows.zip](https://github.com/unne-cli/core/releases/download/v4.1.1/unne-windows.zip) | Windows 10 or newer, 64-bit |
| [unne-macos.tar.gz](https://github.com/unne-cli/core/releases/download/v4.1.0/unne-macos.tar.gz) | macOS, Apple silicon and Intel. Version 4.1.0 is the newest |
| [unne-linux-x86_64.tar.gz](https://github.com/unne-cli/core/releases/download/v4.1.1/unne-linux-x86_64.tar.gz) | Linux x86_64, any distribution |

The archive also holds `unns`, the server. You don't need it on a computer that only opens tunnels.

::: warning
The install scripts at `unne.site/cli/install` and `unne.site/server/install` install version 3.
:::

## Windows

```powershell
winget install Unne.CLI
```

Then open a new terminal. A new version can come to winget a little later than to this page. To update, run `winget upgrade Unne.CLI`.

### Without winget

1. Unpack `unne-windows.zip` and put `unne.exe` into a folder of its own, for example `C:\Tools\unne`.
2. Open **Edit environment variables for your account** from the Start menu, choose **Path**, then **Edit** and **New**, and add that folder.
3. Open a new terminal.

You can also run it from its own folder as `.\unne`.

If the [desktop app](/app/) is on the same computer, the command works with it: they share the sign-in, the tunnels and the service. Up to version 4.1.0 the app could add the command itself. Newer versions don't, and an update of the app removes the one it added.

::: tip Versions 4.0.1 and 4.1.0
winget installs what they need by itself. If you unpacked the archive, they need the [Microsoft Visual C++ Redistributable (x64)](https://aka.ms/vc14/vc_redist.x64.exe). Without it Windows says that `VCRUNTIME140.dll` was not found. Newer versions need nothing else.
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

## Check

```bash
unne --version
```

Then [sign in](/cli/sign-in).

## Updating

```bash
unne update            # look for a new version, ask, and install it
unne update --check    # only look
```

`unne` gets new versions from the server it is signed in to, so whoever runs the server decides [when they appear](/server/updates). It installs only what is signed by UNNE and newer than itself.

If the [background service](/cli/background) is installed, no password is needed. Otherwise `unne` asks for an administrator's rights; on Windows run `unne update` in a terminal opened as administrator. Tunnels are away for a few seconds and come back at the same addresses. If the new version does not start, the old one is put back.

On a Windows computer with the [desktop app](/app/) this updates the app and its service. Update a separate `unne` with winget, or replace `unne.exe` yourself.

### Automatic updates

They are **off** until you turn them on, on each computer. They need the background service:

```bash
unne update --auto on
```

The service looks for a new version every 6 hours. It installs one when no visitor is connected, or after 24 hours in any case. A version that failed is not tried again by itself.

### By hand

If the server offers no updates, replace the program with the new one. If the background service is installed, then run this from the new version:

```bash
unne service install
```

With the desktop app leave this step out: the app brings the service.

The sign-in and the saved tunnels stay.

## Removing

If the desktop app is on the same computer, only delete the program: the service and the sign-in belong to the app as well. Otherwise:

```bash
unne service uninstall
unne logout
```

Then delete the program and the [agent's folder](/cli/configuration#folder). Revoke the device under **My devices** on the website.
