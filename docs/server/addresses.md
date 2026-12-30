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
