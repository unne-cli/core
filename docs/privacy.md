# Privacy Policy

Effective from the release of version 4. This policy covers the UNNE 4 command line (`unne`), the UNNE 4 desktop app and the UNNE 4 server (`unns`).

In short: UNNE has no advertising, no analytics and no automatic crash reports. The program talks to the server you sign in to and to the local services you publish. What it sees there is used to run your tunnels.

## Who is responsible

UNNE is self-hosted, so the answer depends on the server you sign in to.

- **A server run by someone else**, such as your company. Whoever runs it (the operator) decides who has access and how long data is kept, and is responsible for it. The UNNE project receives nothing from that server. Ask the operator about your data.
- **The server of the UNNE project.** `unne login` without an address uses it. The UNNE project is its operator, and this policy describes how it handles your data.

You are responsible for what you publish through a tunnel and for telling your visitors about it where the law requires that.

## On your computer

The program keeps this in [its own folder](/cli/configuration#folder), readable only by you, the administrators of the computer and the background service:

| What | Why | How long |
| --- | --- | --- |
| Device token and device key | To sign this computer in to the server | The token until you sign out or remove the folder, the key until you remove the folder |
| A hash of the computer's system identifier | To notice that the folder was copied to another computer. The identifier itself is not kept, and the hash is not sent | Until you remove the folder |
| Server address, saved tunnels, the last commands from the website | To open your tunnels again | Until you delete them or remove the folder |
| Service log on macOS and Windows: connections, user name, errors | To find problems | Until you delete the file |

On Linux the service logs to the system journal, which has its own rules. If the Windows app crashes, it writes the reason to `%LOCALAPPDATA%\UNNE 4\crash.txt`. The file stays on your computer and is not sent anywhere.

### Request inspection

For tunnels that carry web traffic, the program shows you recent requests: time, method, path, headers, the visitor's IP address, and up to 256 KB of each request and response body. It keeps the last 500 requests **in memory only**. They are gone when the program stops, and they are not sent to the server as a history. Headers and bodies can contain passwords and personal data of your visitors, so take care when you share your screen.

## What is sent to the server

- **To sign in and stay connected:** the token, the device key, the computer's name, operating system, processor type and program version. The server also sees the computer's IP address.
- **Tunnels:** the name, type, address and local service of the tunnels you open. The background service also reports your saved tunnels, so that the website can show them.
- **Traffic:** everything visitors and your local service send to each other passes through the server.
- **Updates:** the program asks its own server whether there is a new version.

The connection between your computer and the server is always encrypted with TLS. The server itself can read the traffic, because it receives the visitor's connection and passes it on. Whether the visitor's own connection is encrypted depends on the address and the protocol: a TCP tunnel is passed on as it is. If the operator must not be able to read the data, use a protocol with its own end-to-end encryption, such as SSH.

## What the server keeps

| What | How long |
| --- | --- |
| Account: user name, email if given, role, limits, language, last activity. Passwords only as a hash. With an identity provider, also the identifier it uses for you | Until the account is deleted |
| Devices: name, operating system, program version, IP address, last activity, saved tunnels. Tokens and device keys only as a hash | Until the device or the account is deleted |
| Reserved addresses and their protection rules, access requests | Until they or the account are deleted |
| Amount of traffic per account and hour, without its content | Until the account is deleted |
| Commands given on the website for your computers | 4 weeks |
| Website sign-ins | Up to 14 days |
| Requests to [webhook addresses](/server/webhooks): time, IP address, path, headers and up to 1 MB of the body | 1, 7 or 30 days, as the owner of the webhook chooses, and at most 1000 requests or 100 MB |
| Audit log of actions in the panel: who, what, when, IP address | Not deleted automatically; the operator decides |
| Server log: connections, user names, device names, IP addresses, tunnel addresses | As the operator's system is set up |

**The content of tunnel traffic is not stored on the server.** It is passed on and forgotten. Webhooks are the exception, because keeping requests is what they are for.

The website uses only the cookies it needs for signing in, and remembers a light or dark look in the browser. If a [warning page](/server/error-pages#warning-page) is shown before a tunnel, one more cookie remembers for 7 days that the visitor chose to go to the site. The operator may keep backups, in which deleted data remains until the backup is replaced.

## Who else receives data

UNNE does not sell data or use it for advertising. Data leaves the server only in these cases:

- **Visitors and your own services** receive the traffic you publish. Your local service gets the visitor's IP address in the `X-Forwarded-For` header.
- **An identity provider**, if the operator connected one, takes part in signing in.
- **Notifications**: if the operator turned them on, events such as a user name and a device go to Telegram or to an address the operator chose.
- **Webhook forwarding** passes received requests on to the tunnel that the webhook's owner chose.
- **The law**, where the operator is obliged to disclose data.

## Your choices

- `unne logout` removes the sign-in from the computer.
- Revoking a device on the website makes its token useless at once and closes its tunnels.
- Starting tunnels from the website is off until you turn it on at the computer.
- Saved tunnels, webhooks and their requests can be deleted at any time.
- To remove everything from a computer, [uninstall the program](/cli/installation#removing) and delete its folder.
- To see, correct or delete your account's data, ask the operator of your server. For the server of the UNNE project, use the contact below.

## Changes and contact

Changes to this policy are published on this page. Its history is public in the [repository](https://github.com/unne-cli/core/commits/main/docs/privacy.md).

Questions and requests about your data: [khamrakulov.700@gmail.com](mailto:khamrakulov.700@gmail.com).

For anything else you can also [open an issue](https://github.com/unne-cli/core/issues). Issues are public, so do not put personal data, tokens or traffic in them.
