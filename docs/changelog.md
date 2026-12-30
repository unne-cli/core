# Changelog

Downloads: [version 4.0.1](https://github.com/unne-cli/core/releases/tag/v4.0.1), [all releases](https://github.com/unne-cli/core/releases).

## Version 4

A rewrite of the server, the command line and the desktop app. It does not work together with version 3: see [Moving from version 3](/guide/upgrading).

- **Sign-in with a code.** `unne login` shows a code, and you type it on the website. One sign-in works on one computer.
- **Tunnel types**: HTTP, WebSocket, GraphQL, gRPC, TCP, SSH, RDP, PostgreSQL, MySQL, Oracle, Redis and Kubernetes. Each type is allowed, available on request, or hidden for a client.
- **Native [desktop app](/app/)** for Windows. An app for macOS comes in a later version.
- **System service** on Windows, macOS and Linux that starts with the computer, before anyone signs in.
- **Webhooks** that are answered and kept while your computer is off.
- **Tunnels from the website**, if the computer allows it.
- **Pages for visitors** in Russian and English, with the name and colour of your server.
- **Address protection**: a password, a list of networks, a request limit.
- **Sign-in with an identity provider** through OpenID Connect.
- **Notifications** in Telegram or at your own address.
- **Updates from your own server** with `unne update`, by themselves if you turn that on.
- **New website** for administrators and clients in Russian, English and Uzbek.
- **New [server API](/api/)** and a [local API of the agent](/api/agent).

## Version 3 and earlier

See the [version 3 changelog](/v3/changelog).
