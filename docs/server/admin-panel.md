# Website

One website serves administrators and clients. It is at the server's `public_url`, for example `https://app.example.com`. It speaks Russian, English and Uzbek and has a light and a dark look.

Press **Ctrl K** (**⌘ K** on a Mac) to find a tunnel, a client, an address or a page.

## For everyone

| Page | |
| --- | --- |
| **My tunnels** | Open tunnels and tunnels saved on your computers, reserved addresses and [their protection](/server/addresses#protection). [Start a tunnel](/cli/remote-control) if the computer allows it |
| **My devices** | Your computers, and the programs for download if the server [has them](/server/updates). Connect one with a code, revoke one you no longer use |
| **Webhooks** | Your [webhooks](/server/webhooks) and the requests they took |
| **Tunnel types** | What you may open, and what you can ask for |
| **Account** | Your username, email, role, tunnel limit and types; language, light or dark look, password |

## For administrators

| Page | |
| --- | --- |
| **Overview** | Open tunnels, devices online, today's traffic, the certificate and the server's version |
| **Tunnels** | Everything that is open now. The list updates by itself. You can close a tunnel |
| **Clients** | [People and what they may do](/server/users) |
| **Addresses** | [Reserved subdomains and ports](/server/addresses) |
| **Webhooks** | Webhooks of all clients |
| **Access requests** | Clients asking for a tunnel type |
| **Activity log** | Who changed what, newest first |
| **Settings** | See below |

An administrator is also a client, with their own tunnels and devices.

A tunnel closed by an administrator does not open again by itself. The client has to start it. The same is true for a tunnel that reached its [running time](/server/users#limits).

## Settings

Changes apply at once.

| Setting | |
| --- | --- |
| Name | Shown on the sign-in page, in the page titles and on [pages for visitors](/server/error-pages) |
| Default language | For the sign-in page, pages for visitors and new clients, when the browser asks for none of our languages |
| Services | [Tunnels and webhooks](/server/users#services) for the whole server. One that is off disappears for every client. What they saved comes back when you turn it on |
| Main colour, gradient | The look of the website and of pages for visitors |
| Password sign-in | When off, only administrators can use a password. Turn it off only when clients sign in with an [identity provider](/server/identity-provider) |
| Tunnel types | Which types work on this server at all, and what a new client gets |
| For new clients | Limits that are filled in when you add someone. Existing clients keep theirs |
| New addresses | [What made-up subdomains look like](/server/addresses#addresses-that-the-server-makes-up), and how many addresses a new client gets |
| Blocked names | Subdomains nobody can take, such as `mail` or `login`. An administrator can still reserve one for a client |
| Notifications | [Who is told about events](/server/notifications) |

Domain, ports, certificate and identity provider are in [`server.toml`](/server/configuration).

## Signing in

Use a username and a password, or [your identity provider](/server/identity-provider) if the server has one.

A session lasts 14 days, or one day after a sign-in with the identity provider. A password has at least 10 characters. After 10 wrong passwords for one name from one IP address the server makes that address wait up to 15 minutes. Changing a password signs out the other browsers.
