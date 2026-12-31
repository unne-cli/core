# Changelog

Downloads: [version 4.1.1](https://github.com/unne-cli/core/releases/tag/v4.1.1), [all releases](https://github.com/unne-cli/core/releases).

## Version 4.1.1

For Windows and Linux. On macOS [version 4.1.0](/cli/installation) stays the newest.

- **Windows without the Visual C++ Redistributable**: the app and the command line work there. Before, the service did not start and Windows said that `VCRUNTIME140.dll` was not found.
- **The Windows app no longer brings the `unne` command** for the terminal. An update removes the one that the app added. If you use it, [install it separately](/cli/installation#windows): it works with the app and its account.

## Version 4.1.0

- **Tunnels and webhooks have a switch each**, for the [whole server](/server/admin-panel#settings) and for [one client](/server/users#services).
- **A tunnel without the warning page**, if the administrator [lets the client choose](/server/users#limits): `unne http 3000 --skip-warning all`.
- **Running time of a tunnel** can be limited, and own [subdomains and ports](/server/users#own-addresses) can be forbidden.
- **[New addresses](/server/addresses#addresses-that-the-server-makes-up)**: four formats for names that the server makes up, and addresses reserved for every new client.
- **Traffic limit for a quarter**, besides a day and a month.
- **Pages for visitors in Uzbek** too, and a [default language](/server/admin-panel#settings) for browsers that ask for another one. It is Russian until you change it; before, it was English.
- **Forms on the website say what to correct** when they cannot be saved.

Update the server first. `--skip-warning` also needs version 4.1.0 on the computer.

## Version 4

A rewrite of the server, the command line and the desktop app. It does not work together with version 3: see [Moving from version 3](/guide/upgrading).

- **Sign-in with a code.** `unne login` shows a code, and you type it on the website. One sign-in works on one computer.
- **Tunnel types**: HTTP, WebSocket, GraphQL, gRPC, TCP, SSH, RDP, PostgreSQL, MySQL, Oracle, Redis and Kubernetes. Each type is allowed, available on request, or hidden for a client.
- **Native [desktop app](/app/)** for Windows. An app for macOS comes in a later version.
- **System service** on Windows, macOS and Linux that starts with the computer, before anyone signs in.
- **Webhooks** that are answered and kept while your computer is off.
- **Tunnels from the website**, if the computer allows it.
- **Pages for visitors** in the language of the browser, with the name and colour of your server.
- **Address protection**: a password, a list of networks, a request limit.
- **Sign-in with an identity provider** through OpenID Connect.
- **Notifications** in Telegram or at your own address.
- **Updates from your own server** with `unne update`, by themselves if you turn that on.
- **New website** for administrators and clients in Russian, English and Uzbek.
- **New [server API](/api/)** and a [local API of the agent](/api/agent).

## Version 3 and earlier

See the [version 3 changelog](/v3/changelog).
