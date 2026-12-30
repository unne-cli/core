# Getting Started

You need a Linux machine with a public IP address, a domain, and a certificate that covers `*.example.com`. If someone already runs a server for you, start at [step 3](#_3-sign-in-on-your-computer).

To look at UNNE without any of this, [try it on one computer](/guide/try).

## 1. Install the server

Follow [Server installation](/server/installation). At the end you have:

- the website at `https://app.example.com`;
- tunnels at `https://<name>.example.com`;
- an administrator and their password.

## 2. Add a client

Sign in to the website, open **Clients** and press **New client**. Give the person their username and password. You can also use the administrator's own account for your first tunnel.

## 3. Sign in on your computer

[Install the CLI](/cli/installation), then run:

```bash
unne login app.example.com
```

The terminal shows a code and opens the website:

```
Your code:  K7QM-4XWP

Type it in at  https://app.example.com/activate
```

Sign in on the website, type the code, check that the device shown there is yours, and press **Connect**. There is no token to copy. See [Signing in](/cli/sign-in).

## 4. Open a tunnel

```bash
unne http 3000 --subdomain shop
```

```
  https://shop.example.com  ->  localhost:3000

  Ctrl+C to stop
```

Your local site is now at `https://shop.example.com`.

## 5. Keep it open

A tunnel started this way lives as long as the terminal. To have it open all the time, also after a restart of the computer:

```bash
unne service install
unne http 3000 --subdomain shop --background
```

## Next

- [HTTP tunnels](/cli/http-tunnels) and [port tunnels](/cli/tcp-tunnels)
- [Clients and access](/server/users)
- [Webhooks](/server/webhooks)
- [Server API](/api/)
