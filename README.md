# UNNE

Self-hosted tunnels: publish a service that runs on your computer at a public address, through a server of your own.

```bash
unne login app.example.com       # type the code on the website
unne http 3000 --subdomain shop  # https://shop.example.com
unne postgres                    # app.example.com:20017
```

This repository holds the documentation and the releases.

## Features

- Websites, APIs, WebSocket, GraphQL and gRPC on a subdomain; SSH, RDP, PostgreSQL, MySQL, Oracle, Redis and any TCP service on a port
- A system service that keeps tunnels open from the moment the computer starts
- Sign-in with a code: no tokens to copy, and one sign-in works on one computer
- Limits, tunnel types and reserved addresses for each client
- Address protection with a password, a list of networks or a request limit
- Webhooks that are answered while your computer is off
- Sign-in with your identity provider (OpenID Connect), notifications, and an API

## Download

[Version 4.1.1](https://github.com/unne-cli/core/releases/tag/v4.1.1): desktop app for Windows, command line and server for Windows and Linux. The files for macOS are in [version 4.1.0](https://github.com/unne-cli/core/releases/tag/v4.1.0). An app for macOS comes in a later version.

## Documentation

- [What is UNNE?](https://unne.site/guide/)
- [Try it on one computer](https://unne.site/guide/try)
- [Server installation](https://unne.site/server/installation)
- [CLI installation](https://unne.site/cli/installation)
- [Desktop app](https://unne.site/app/)
- [Server API](https://unne.site/api/)

## Version 3

Versions 3 and 4 do not work together. Version 3 has [its own documentation](https://unne.site/v3/guide/) and stays in [release v3.2.3](https://github.com/unne-cli/core/releases/tag/v3.2.3).

```bash
curl -fsSL https://unne.site/server/install | sudo UNNE_VERSION=v3.2.3 bash
```

See [Moving from version 3](https://unne.site/guide/upgrading).

## Contributing

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for translation and documentation contributions.

## License

MIT
