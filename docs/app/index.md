# Desktop App

The UNNE app for Windows opens tunnels without a terminal. It is a native app, made with WinUI 3. Its interface is in Russian for now.

It is a separate product from the [command line](/cli/), with its own installer. You can use either one or both.

## Install

| System | Download |
| --- | --- |
| Windows 10 (1809) or newer, 64-bit | [UNNE-4.1.0-setup.exe](https://github.com/unne-cli/core/releases/download/v4.1.0/UNNE-4.1.0-setup.exe) |

On macOS and Linux use the [command line](/cli/installation). An app for macOS comes in a later version.

The [release](https://github.com/unne-cli/core/releases/tag/v4.1.0) also has `checksums.txt` with the checksums of the installer and the archives.

::: warning First install the Visual C++ Redistributable
Versions 4.0.1 and 4.1.0 need the [Microsoft Visual C++ Redistributable (x64)](https://aka.ms/vc14/vc_redist.x64.exe). Many computers have it already. Without it the installer stops at starting the service and Windows says that `VCRUNTIME140.dll` was not found. If you see that, install it and run the UNNE installer again.
:::

Run the installer. It asks for administrator rights, because it also installs the [background service](/cli/background).

The installer is not signed, so Windows may show *Windows protected your PC*. Press **More info**, then **Run anyway**.

## Sign in

1. Enter the domain of your server, such as `app.example.com`. A port is needed only if the server uses an unusual one.
2. The app shows a code. Open the website, sign in and type the code there. Any device will do, a phone too.
3. When you approve it on the website, the app goes on by itself.

It works like [`unne login`](/cli/sign-in).

## Tunnels

Choose the type, enter the local address, and a name if you want one of your own. All [types of the command line](/cli/#commands) are there. If you may not open a type, you can ask the administrator for it.

A tunnel is saved. Closing the window does not close it: the app stays next to the clock.

If the administrator lets you, you can open a website [without the warning page](/cli/http-tunnels#without-the-warning-page).

**Requests** shows the last 500 HTTP requests with headers and bodies, and can send one again.

## Settings

| Setting | |
| --- | --- |
| Keep tunnels open after a restart | The [background service](/cli/background). It starts with the computer, before anyone signs in. The installer sets it up |
| Control tunnels from the website | [Off](/cli/remote-control) until you turn it on |
| Open the app at sign-in | |
| Tell about a lost connection | |
| The `unne` command in the terminal | Adds the command line, with the same sign-in and tunnels |
| Update automatically | Off until you turn it on. Needs the service |

## Together with the command line

The app and `unne` on one computer use the same background agent. They share the sign-in and the saved tunnels, and count as **one device**.

## Updates

The app gets new versions from [your server](/server/updates). Open its settings to look for one and install it. Tunnels are away for a few seconds and keep their addresses. If the new version does not start, the old one is put back.

If the server offers no updates, download the new installer and run it. The sign-in and the tunnels stay.

## Remove

Open **Settings** in Windows, then **Apps**, and remove **UNNE 4**. This removes the app, the service, the `unne` command that the app added and everything else it set up.

The uninstaller asks whether to remove the sign-in and the list of tunnels on this computer too. Choose **No** if you are going to install UNNE again: everything will then be as it was.

## Version 3

The app of version 3 does not work with a version 4 server, and is a separate program: both can be installed. It is described in the [version 3 documentation](/v3/cli/desktop).
