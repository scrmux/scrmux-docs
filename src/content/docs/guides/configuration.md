---
title: Configuration (config.yml)
description: Complete reference for data/config.yml options, CLI/environment overrides, networking, WebRTC, and MCP settings.
---

Scrmux reads its configuration from `data/config.yml` (mounted at `/data/config.yml` in Docker).

:::note[Precedence Order]
Command-line flags and environment variables **override** values defined in `config.yml`.
:::

## Full Option Reference

### Server & TLS

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `listen` | `string` | `"127.0.0.1:8081"` | IP address and port the server listens on (e.g., `0.0.0.0:8081` for LAN/Docker). |
| `tls` | `bool` | `false` | Enable embedded TLS. Required for WebSR, Clipboard Sync, Passkeys, and secure WebSocket transport. |
| `domain` | `string` | `""` | Domain name included in the generated TLS certificate. |

### Authentication & Access Control

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `jwt_secret` | `string` | Auto-generated | Secret key used to sign session JWT tokens. |
| `pin` | `string` | `""` | Optional 6-digit PIN for LAN quick unlock (`/api/unlock`). Leave empty (`""`) to disable PIN unlock (recommended if exposed to the internet). |
| `trusted_ips` | `string[]` | `[]` | IPs or CIDRs allowed to use `/api/unlock`. Keep restricted to trusted LAN or loopback addresses. |
| `trusted_proxies` | `string[]` | `[]` | IPs or CIDRs of trusted reverse proxies allowed to pass client IPs via `X-Forwarded-For`. Leave empty for direct access. |

### MCP (Model Context Protocol)

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `mcp_secret` | `string` | Auto-generated | Strong private token required on every `/mcp` request via `Authorization: Bearer <mcp_secret>`. If empty, MCP is unavailable. |
| `disable_mcp` | `bool` | `false` | Explicitly disable the `/mcp` endpoint. |

:::caution
Newly generated configurations include a random `mcp_secret`. If you are upgrading an existing configuration, make sure to set a strong `mcp_secret` manually and always use HTTPS when accessing `/mcp` over a network.
:::

### WebRTC & Networking

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `mtu` | `int` | — | Maximum Transmission Unit (MTU) override for media packets. |
| `udp_range_start` | `int` | — | Start of the UDP port range used for WebRTC ICE candidates. |
| `udp_range_end` | `int` | — | End of the UDP port range used for WebRTC ICE candidates. |
| `ice_servers` | `string[]` | `[]` | Custom STUN / TURN server URLs for WebRTC NAT traversal. |

## Example `data/config.yml`

```yaml
listen: "0.0.0.0:8081"
tls: true
domain: "scrmux.local"

jwt_secret: "replace-with-a-strong-random-secret"
mcp_secret: "replace-with-a-strong-mcp-token"
disable_mcp: false

# Leave pin empty ("") if the server is reachable from the internet
pin: ""
trusted_proxies: []
trusted_ips:
  - "127.0.0.1/32"
  - "192.168.1.0/24"

# Optional WebRTC tuning
# mtu: 1200
# udp_range_start: 50000
# udp_range_end: 50100
# ice_servers:
#   - "stun:stun.l.google.com:19302"
```

## Persistent Data

Device identities, display names, connection addresses, accounts, and passkeys are persisted in the SQLite database under `./data`. Existing device UUIDs are preserved across upgrades—make sure to back up `./data` before migrating hosts.