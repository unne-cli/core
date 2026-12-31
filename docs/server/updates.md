# Updates for Computers

Computers don't ask the internet for a new version of UNNE. They ask **your server**, so you decide when your people update.

## Hand out a release

The [release](https://github.com/unne-cli/core/releases/tag/v4.1.1) has a file `unne-updates.tar`. It holds a folder `updates` with the programs for Windows and Linux and their signature. Put the folder into the server's data folder, as root:

```bash
curl -fLO https://github.com/unne-cli/core/releases/download/v4.1.1/unne-updates.tar
tar -xf unne-updates.tar -C /root
chown -R unne4: /root/updates
rm -rf /var/lib/unne4/updates
mv /root/updates /var/lib/unne4/updates
```

The server need not restart. Check what it offers:

```bash
curl -s https://app.example.com/updates/release.json
```

[Update the server](/server/installation#updating) first, then hand out the same version to computers.

::: warning No macOS programs in 4.1.1
The newest programs for macOS are in [version 4.1.0](https://github.com/unne-cli/core/releases/tag/v4.1.0). A server that hands out 4.1.1 stops offering programs for macOS, also for download on the website. Macs keep the version they have and go on working.
:::

To stop offering updates, delete the folder. Another place for it is set with [`updates_dir`](/server/configuration#settings).

## What happens on computers

- The background service asks the server a minute after it starts and then every 6 hours.
- Nothing is installed until the user runs [`unne update`](/cli/installation#updating), unless they turned on automatic updates on that computer.
- The website offers the same files for download.

## Signature

The programs accept only a release that is signed by UNNE and newer than what is installed, and check every file against it. So a server cannot hand out changed files or an old version, and you cannot add files of your own.
