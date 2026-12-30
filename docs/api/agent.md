# Local Agent API

The background agent on a computer owns the connection to the server. The CLI controls it through this API, and your programs can too. It has nothing to do with the [server API](/api/): it works only on the same computer.

It is [JSON-RPC 2.0](https://www.jsonrpc.org/specification), one JSON object on each line, over:

| System | Address |
| --- | --- |
| macOS | `~/Library/Application Support/UNNE/agent.sock` |
| Linux | `~/.config/unne/agent.sock` |
| Windows | `\\.\pipe\unne-agent` |

No network port is open, so web pages cannot reach it. The [service](/cli/background) or `unne agent` must be running. Batches are not supported.

```bash
echo '{"jsonrpc":"2.0","id":1,"method":"status"}' | nc -U ~/.config/unne/agent.sock
```

## Methods

| Method | Parameters | Result |
| --- | --- | --- |
| `status` | | [Status](#types) |
| `login.start` | `server?`, `ca_file?` | `user_code`, `verification_url`, `expires_in`. The agent then waits for the approval by itself |
| `login.cancel` | | `{}` |
| `reconnect` | | Status. Tries to connect now instead of at `retry_at`, also when `rejected` |
| `logout` | | Status |
| `account` | | The [User](/api/objects#user) with `addresses` and `access_requests` |
| `access.request` | `protocol`, `reason?` | [AccessRequest](/api/objects#accessrequest) |
| `tunnels.list` | | `tunnels`: list of Tunnel |
| `tunnels.create` | TunnelSpec | Tunnel. It is saved and opened |
| `tunnels.update` | `id` and fields of TunnelSpec | Tunnel |
| `tunnels.start`, `tunnels.stop` | `id` | Tunnel |
| `tunnels.delete` | `id` | `{}` |
| `requests.list` | `tunnel_id?`, `limit?` (100) | `requests`: list of RequestSummary, newest first |
| `requests.get` | `id` | RequestDetail |
| `requests.replay` | `id` | RequestDetail of the new request |
| `requests.clear` | | `{}` |
| `remote_control.set` | `value`: `off`, `localhost` or `any_host` | Status |
| `update.get` | | [Update](#types) |
| `update.check` | | Update. Asks the server now |
| `update.install` | | Update. Downloads, checks and installs. The connection breaks while the agent is replaced |
| `update.set_auto` | `enabled` | Update. Needs the service, else `no_service` |
| `subscribe` | | `{}`. [Notifications](#notifications) follow on this connection |
| `shutdown` | | `{}`. The system starts the service again |

`server` is a domain, or `host:port`. Without it the agent uses UNNE's own server.

## Requests

The agent keeps the last 500 HTTP requests in memory, with the first 256 KiB of each body. What passes through the tunnel is not cut. `requests.replay` sends a kept request to the local service once more.

## Notifications

After `subscribe` the agent sends messages without an `id`:

| Method | Parameters |
| --- | --- |
| `status.changed` | Status |
| `tunnel.changed` | Tunnel |
| `tunnel.deleted` | `id` |
| `request.changed` | RequestSummary, when a request starts and when it ends |
| `update.changed` | Update |
| `command.done` | `action`, `tunnel` (its name), `error`: the owner did this on the website |
| `resync` | `{}`. Some messages were lost: read the lists again |

Ignore those you don't know.

## Types

```ts
type Status = {
  version: string
  state: "logged_out" | "connecting" | "online" | "waiting" | "rejected"
  // waiting: no connection, tries again at retry_at
  // rejected: the server refused for good, sign in again
  server: string | null         // "app.example.com:8443"
  account: { id: string, username: string } | null
  login: { user_code: string, verification_url: string } | null
  retry_at: string | null
  error: { code: string, message: string } | null
  service: boolean              // started by the system
  remote_control: "off" | "localhost" | "any_host"
  base_domain: string | null    // null until the server has answered
  tcp_host: string | null
}

type Update = {
  state: "none" | "available" | "downloading" | "ready" | "installing" | "failed"
  // ready: downloaded, and waits for "unne update --apply" with an administrator's rights
  current: string
  version: string | null        // the new one
  notes: { ru: string, en: string } | null
  size: number | null           // bytes
  downloaded: number
  checked_at: string | null
  error: { code: string, message: string } | null
  automatic: boolean
  installer: "service" | "admin" // service: no password is needed
}

type TunnelSpec = {
  name: string                  // unique on this computer
  proto: "http" | "websocket" | "graphql" | "grpc" | "tcp" | "ssh" | "rdp" | "postgres" | "mysql"
       | "oracle" | "redis" | "kubernetes"
  upstream: string              // "localhost:3000"
  subdomain?: string | null     // null: the server picks one, and it is kept
  remote_port?: number | null   // the same
  host_header?: string | null   // "rewrite": the local address. Not for grpc
  skip_warning?: ("browser" | "api")[] // who gets no warning page. Needs `warning_choice` in `account`
  enabled?: boolean             // true
}

type Tunnel = TunnelSpec & {
  id: string
  state: "stopped" | "opening" | "online" | "failed"
  url: string | null
  error: { code: string, message: string } | null
  retrying: boolean
  bytes_in: number              // since the agent started
  bytes_out: number
  connections: number           // open now
  opened_at: string | null
  upstream_ok: boolean | null   // whether the local service answered last time
}

type RequestSummary = {
  id: string
  tunnel_id: string
  started_at: string
  duration_ms: number | null    // null: still running
  method: string
  path: string                  // gRPC: "/shop.Orders/Add"
  operation: string | null      // GraphQL, after the end: "mutation AddOrder"
  status: number | null
  request_bytes: number
  response_bytes: number
  client_addr: string
  error: string | null          // gRPC: also "gRPC status 5", with status 200
}

type RequestDetail = RequestSummary & {
  request_headers: [string, string][]
  response_headers: [string, string][]
  request_body: { base64: string, truncated: boolean }
  response_body: { base64: string, truncated: boolean }
}
```

## Errors

Mistakes in a call have the usual JSON-RPC codes. All others have the code `-32000` and a word in `data.code`:

```json
{"jsonrpc": "2.0", "id": 3, "error": {"code": -32000, "message": "Not found", "data": {"code": "not_found"}}}
```

`not_found`, `name_taken`, `invalid`, `logged_out`, `server_unreachable`, `refused`, `not_replayable`, `no_service`, `io`.

`error` in Status and Tunnel has the [codes of the server](/cli/error-codes), and in Update [these](/cli/error-codes#while-updating).
