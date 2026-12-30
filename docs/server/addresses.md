# Reserved Addresses

Without a reservation a client can take any free name with `--subdomain`, and anyone else can take it when the tunnel is closed. A reserved subdomain or port is used only by its owner.

On the website open **Addresses** and press **Reserve an address**. Choose the client, then either a subdomain or a port in the [server's range](/server/configuration#tcp).

The client uses it like any other address:

```bash
unne http 3000 --subdomain shop
unne postgres --port 20017
```

They see their addresses under **My tunnels**.

- Reserving a name does not close a tunnel that another client already has there. Close it under **Tunnels**.
- Names under **Blocked names** in the settings can be reserved for a client. The names [the server keeps for itself](/server/configuration#names-the-server-keeps) cannot.
- **Release** makes the address free for everyone.

## Addresses that the server makes up

Under **Settings**, **New addresses** you choose what a subdomain looks like when the client did not name one:

| Format | Example | |
| --- | --- | --- |
| Random | `a7f3k2m9` | 8 letters and digits. This is the default |
| Words | `swift-hawk` | Easy to remember, but also easier to guess |
| ULID | `01jf5xr3kpmn8d4e2q7v0btw9a` | Sorts by time |
| UUID v4 | `9dc05aa2-d199-4533-bdd2-44208609fed6` | |

Addresses that tunnels have already stay the same.

### Reserve for new clients

The server can reserve up to 50 subdomains and up to 50 ports for every new client, also for one who comes through the [identity provider](/server/identity-provider). Subdomains have the format above, ports are random ones from the [server's range](/server/configuration#tcp). Clients who are there already are not affected.

If there are too few free ports, the client is added with fewer, and the website tells you how many are missing.

Together with [**Own subdomain** and **Own TCP port**](/server/users#own-addresses) turned off, clients have exactly the addresses you gave them and those that the server makes up.

## Protection

You can limit who opens a reserved address. The owner does it under **My tunnels**, an administrator under **Addresses**: press the shield, **Protect the address**.

| Rule | A visitor who does not fit gets |
| --- | --- |
| **Username and password** | 401. The browser asks for them before the site opens. Only for subdomains |
| **Only these IPs** | 403. Addresses and networks, such as `203.0.113.0/24`, up to 200 |
| **Requests per minute** | 429. Counted for each IP address. On a port it counts connections |

- The rules apply at once, also to a tunnel that is open. A long connection, such as a WebSocket or a database session, is cut off if the visitor's IP address is no longer allowed.
- After 10 wrong passwords in a minute from one IP address the answer is 429 as well.
- The local service does not see this password. If it asks for a password in the same way (HTTP Basic), use one of the two, not both.
- On a port, a visitor who is refused is simply disconnected.
- Requests that a [webhook](/server/webhooks) passes on to the tunnel are not checked.
- The rules belong to the reservation. If you release the address, they are gone.

::: tip Behind a reverse proxy
The server must know the real IP address of the visitor. Set [`behind_proxy`](/server/configuration#listen), as the installation page does, otherwise all visitors look like one.
:::
