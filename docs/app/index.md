# Desktop App

The UNNE app opens tunnels without a terminal. It is a native app: SwiftUI on macOS, WinUI 3 on Windows. Its interface is in Russian for now.

It is a separate product from the [command line](/cli/), with its own installer. You can use either one or both.

## Install

| System | Download |
| --- | --- |
| Windows 10 (1809) or newer, 64-bit | [UNNE-4.0.0-setup.exe](https://github.com/unne-cli/core/releases/download/v4.0.0/UNNE-4.0.0-setup.exe) |
| macOS 14 or newer, Apple silicon and Intel | [unne-app-macos.tar.gz](https://github.com/unne-cli/core/releases/download/v4.0.0/unne-app-macos.tar.gz) |

There is no app for Linux. Use the command line there.

### Windows

Run the installer. It asks for administrator rights, because it also installs the [background service](/cli/background).

The installer is not signed, so Windows may show *Windows protected your PC*. Press **More info**, then **Run anyway**.

### macOS

Unpack the archive and move `UNNE.app` to **Applications**.

macOS stops the app at the first start, because Apple has not checked it. Open **System Settings**, **Privacy & Security**, and press **Open Anyway** next to the message about UNNE.

## Sign in

1. Enter the domain of your server, such as `app.example.com`. A port is needed only if the server uses an unusual one.
2. The app shows a code. Open the website, sign in and type the code there. Any device will do, a phone too.
3. When you approve it on the website, the app goes on by itself.

It works like [`unne login`](/cli/sign-in).

## Tunnels

Choose the type, enter the local address, and a name if you want one of your own. All [types of the command line](/cli/#commands) are there. If you may not open a type, you can ask the administrator for it.

A tunnel is saved. Closing the window does not close it: the app stays in the menu bar on macOS and next to the clock on Windows.

**Requests** shows the last 500 HTTP requests with headers and bodies, and can send one again.

## Settings

| Setting | |
| --- | --- |
| Keep tunnels open after a restart | Installs the [background service](/cli/background). It starts with the computer, before anyone signs in. On Windows the installer does this already |
| Control tunnels from the website | [Off](/cli/remote-control) until you turn it on |
| Open the app at sign-in | |
| Tell about a lost connection | |
| The `unne` command in the terminal | Adds the command line, with the same sign-in and tunnels |
| Update automatically | Off until you turn it on. Needs the service |

On macOS without the service, tunnels stay open when you quit the app, but not after a restart.

## Together with the command line

The app and `unne` on one computer use the same background agent. They share the sign-in and the saved tunnels, and count as **one device**.

## Updates

The app gets new versions from [your server](/server/updates). Open its settings to look for one and install it. Tunnels are away for a few seconds and keep their addresses.

## Remove

- **Windows**: **Settings**, **Apps**, **UNNE 4**. This removes the service too.
- **macOS**: turn off **keep tunnels open after a restart** in the app's settings, quit the app and delete it from **Applications**.

The sign-in and the saved tunnels stay in the [agent's folder](/cli/configuration#folder). Delete it as well if you don't need them.

## Version 3

The app of version 3 does not work with a version 4 server, and is a separate program: both can be installed. It is described in the [version 3 documentation](/v3/cli/desktop).
