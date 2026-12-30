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

## Services

A client has two services, and each has a switch of its own:

| Service | When it is off |
| --- | --- |
| **Tunnels** | Open tunnels close at once, and new ones are refused. The computers stay connected |
| **Webhooks** | The client's webhook addresses answer 404, and requests that come meanwhile are not kept |

Nothing is deleted. When you turn a service on again, saved tunnels open by themselves and webhooks take requests again. The same two switches for everyone are under [**Settings**](/server/admin-panel#settings): a client has a service only if it is on in both places.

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
| Traffic | In both directions, per day, calendar month or quarter. Counted in UTC. A quarter begins on the 1st of January, April, July and October |
| Tunnel running time | In minutes. Then the tunnel closes, and somebody has to [start it](/cli/background) again |
| Warning page | Whether browsers see a [warning](/server/error-pages#warning-page) before the first visit |
| The client may switch the page off | Whether the client can open tunnels [without the warning page](/cli/http-tunnels#without-the-warning-page). Off for new clients |

`0` means no limit. When the traffic is used up, the client's computers are disconnected and come back in the next period.

### Own addresses

| Switch | When it is off |
| --- | --- |
| **Own subdomain** | The client cannot choose any free subdomain. They use those [reserved](/server/addresses) for them, or a name that the server makes up |
| **Own TCP port** | The same for ports |

An address that the server made up stays with its tunnel, also after a restart. If you turn a switch off, tunnels at other addresses close at once.

## Devices

Every sign-in from a computer is a device. The list shows its name, system, version, last IP address, and whether it is online. **Revoke** disconnects it at once, and its sign-in stops working.

A device works only on the computer that signed in first. If its token turns up elsewhere, the activity log says *Another computer tried to use the token of this device*.

## Turning access off

**Turn off access** closes the client's tunnels at once and stops them from signing in. Devices and addresses stay, so you can turn it on again. **Delete client** also removes devices, addresses and webhooks and cannot be undone.

At least one administrator with access always remains.
