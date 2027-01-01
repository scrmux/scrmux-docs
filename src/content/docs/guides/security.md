---
title: Security, Passkeys & Reverse Proxy
description: Manage administrator accounts, WebAuthn passkeys, password recovery, PIN unlock rate limits, and reverse proxy headers.
---

After starting Scrmux for the first time, open `https://<your-host>:8081/setup` to create your administrator account.

## Accounts & Passkeys (WebAuthn)

Open the **Account** icon in the web console to add or delete passkeys, change your password, and toggle password login.

- **Requirements**: Passkeys require a browser-trusted HTTPS domain and a WebAuthn-compatible browser. Each passkey is strictly bound to the domain where it was created.
- **Signing in**: Enter the administrator username before selecting passkey login.
- **Safety guardrails**:
  - Register a working passkey on the current domain **before** disabling password login.
  - The last remaining passkey cannot be deleted while password login is disabled.
  - Changing or disabling your password does not revoke existing active sessions or disable trusted-IP PIN login.

:::caution[Before Changing Domains]
Preserve your SQLite database (`./data`) and usable passkeys. Before migrating Scrmux to a new domain, **re-enable password login** so you can sign in and register a new passkey under the new domain.
:::

## Resetting a Forgotten Password

If you are locked out or forgot your password, run the following command directly on the server host:

```bash
./scrmux -D ./data --reset-password <username>
```

What this command does:
1. Resets the specified user's password to a newly generated random password and **prints it once** to the terminal.
2. Re-enables password login for that account.
3. Revokes existing account tokens for that user.
4. Exits immediately without starting the Scrmux server.

:::note
- Protect your terminal output when running `--reset-password`.
- PIN unlock tokens are not tied to individual user accounts and are not revoked by this command.
- Existing active streaming connections are not immediately disconnected.
:::

## PIN Unlock (`/api/unlock`)

When configured with a 6-digit `pin` and `trusted_ips`, clients on trusted local networks can unlock access quickly without a full account login.

- **Internet exposure**: Leave `pin: ""` empty to disable PIN unlock completely if Scrmux is reachable from the public internet. Avoid weak or default PINs.
- **Rate limiting**:
  - **Per IP**: 5 failed attempts trigger a **10-minute** lock.
  - **Global**: 20 failed attempts within 10 minutes trigger a **2-minute** global cooldown (HTTP `429`).
- **IP resolution**:
  - When `trusted_proxies` is empty, `trusted_ips` is matched against the direct TCP peer address, and `/api/unlock` rejects any request carrying `X-Forwarded-For`, `X-Real-IP`, or `Forwarded`.
  - When requests arrive from a listed `trusted_proxies` entry, Scrmux checks the right-most untrusted address in `X-Forwarded-For`.

## Reverse Proxy Configuration

If you run Scrmux behind Nginx, Caddy, or another reverse proxy and want to use `trusted_proxies`:

- **Startup validation**: Wildcard CIDRs (`0.0.0.0/0`, `::/0`), unspecified addresses (`0.0.0.0`, `::`), and IPv4-mapped IPv6 CIDRs in `trusted_proxies` are rejected at startup. Only list actual reverse proxy IPs, never client subnets.
- **Header format**: Only `X-Forwarded-For` is read (`X-Real-IP` alone is rejected). Entries must be valid IP addresses without brackets or port numbers. Missing or malformed headers return HTTP `403` rather than falling back to the proxy's own IP.
- **Localhost caveat**: If `127.0.0.1` is listed in `trusted_proxies`, direct local requests to `http://127.0.0.1:<port>` without `X-Forwarded-For` will also be rejected by `/api/unlock` (use password or passkey login instead).
- **Docker deployments**: Put the reverse proxy and Scrmux on a dedicated network and list the proxy container's **exact IP** rather than trusting an entire Docker bridge subnet in both `trusted_proxies` and `trusted_ips`.

### Single-Hop Nginx Example

```nginx
location / {
    proxy_pass [http://127.0.0.1:8081](http://127.0.0.1:8081);
    proxy_http_version 1.1;

    # Required for WebSocket control & streaming
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;

    # Pass clean client IP for trusted_proxies validation
    proxy_set_header X-Forwarded-For $remote_addr;
}
```