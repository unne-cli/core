# Clients and Access

## Adding a client

On the website open **Clients** and press **New client**.

| Field | |
| --- | --- |
| Username | 2 to 32 characters: `a–z`, `0–9`, dot, dash, underscore. It starts with a letter or a digit |
| Password | At least 10 characters. Give it to the client; they can change it. Leave it empty for someone who signs in only with the [identity provider](/server/identity-provider) |
| Email | Optional. The identity provider finds the account by it |
| Role | Client or administrator |

The client then [signs in on their computer](/cli/sign-in) by themselves. You don't make or send tokens.

## Tunnel types

Each type is in one of three states for a client:

| State | The client |
| --- | --- |
| **Allowed** | Opens such tunnels freely |
| **On request** | Sees the type as closed and can ask for it |
| **Hidden** | Does not see the type and cannot ask for it |

Types: HTTP, WebSocket, GraphQL, gRPC, TCP, SSH, RDP, PostgreSQL, MySQL, Oracle, Redis, Kubernetes. A new client may open HTTP, WebSocket, GraphQL and TCP, and can ask for the rest. Change this for new clients under **Settings**. A type that is off there does not work for anyone.

If you take a type away, open tunnels of this type close at once.

::: tip
The type says what a tunnel is meant for. The server does not look inside: someone who may open TCP tunnels can publish a database through one. To keep databases and SSH closed, don't allow TCP either.
:::

### Requests

A client asks under **Tunnel types** and can add a reason. You see it under **Access requests**, and allow or deny it with an answer. Once you allow it, a tunnel that was refused opens by itself.

## Limits

| Limit | |
| --- | --- |
| Tunnels at once | Open tunnels of all the client's computers together |
| Devices | Computers that are **online** at the same time |
| Traffic | In both directions, per day or per calendar month. Counted in UTC |
| Warning page | Whether browsers see a [warning](/server/error-pages#warning-page) before the first visit |

`0` removes a limit. When the traffic is used up, the client's computers are disconnected and come back in the next period.

## Devices

Every sign-in from a computer is a device. The list shows its name, system, version, last IP address, and whether it is online. **Revoke** disconnects it at once, and its sign-in stops working.

A device works only on the computer that signed in first. If its token turns up elsewhere, the activity log says *Another computer tried to use the token of this device*.

## Turning access off

**Turn off access** closes the client's tunnels at once and stops them from signing in. Devices and addresses stay, so you can turn it on again. **Delete client** also removes devices, addresses and webhooks and cannot be undone.

At least one administrator with access always remains.
