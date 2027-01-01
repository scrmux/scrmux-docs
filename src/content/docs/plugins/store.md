---
title: Plugin Store
description: Browse, install, update, configure, and live-reload community or local plugins directly inside Scrmux.
---

Scrmux includes a built-in **Plugin Store** accessible from the floating toolbar. Plugins are standard ES modules that can be installed, enabled, configured, updated, or removed at runtime without restarting the server.

- **Official Community Registry**: [scrmux/scrmux-plugins](https://github.com/scrmux/scrmux-plugins)

## Discovering & Installing Plugins

Open the **Discover** tab in the Plugin Store to browse community extensions:

- **Search & Filter**: Filter plugins by keyword, target platform (`android`, `linux`, `windows`, `macos`), or category.
- **Compatibility Check**: Each card inspects the plugin's target `sdkVersion` against your host client's `SDK_VERSION` and warns you if there is a version mismatch.
- **Permission Review**: Clicking **Install** or inspecting a card opens the detail sheet showing required platforms, capabilities, transport protocols, and declared permissions before installation.

:::caution[Security & Trust Model]
External plugins execute as ES modules in the same browser context as the Scrmux web client. Permission declarations provide transparency and SDK-level guardrails, while the Scrmux backend strictly enforces the active session's permission mask (such as view-only vs. input). **Only install plugins from sources you trust.**
:::

## Managing Installed Plugins

Switch to the **Installed** tab to manage both community and built-in plugins:

- **Enable / Disable**: Toggle individual plugins on or off at any time. Plugins sharing an `exclusiveSlot` automatically deactivate conflicting peers when enabled.
- **Status Badges**:
  - **Running**: Enabled and mounted in the current session (or running globally).
  - **Standby**: Enabled, waiting for a matching session capability/platform/protocol.
  - **Disabled**: Turned off by the user.
  - **Error**: Failed to load or mount (hover the badge to inspect the error message).
- **Configure (Gear Icon)**: Plugins that declare a `settings` schema or register a custom configurator via `ctx.ui.onConfigure()` display a settings button. All plugin settings are persisted in an isolated per-plugin storage bucket.
- **Update & Reload**: When a newer version is published to the registry, click **Update** to upgrade in place. Click **Reload** to force-refresh a plugin module with cache busting.
- **Uninstall**: Unmounts the external plugin, removes its toolbar bindings, and purges its isolated local storage data.

## Developing with the Dev Tab (Live Reload)

You do not need to publish a plugin to test it:

1. Serve your plugin entry file locally (for example, via Vite or any static HTTP server with CORS enabled).
2. Open the **Dev** tab in the Plugin Store.
3. Paste the module URL (e.g., `http://localhost:5173/my-plugin.js`) and click **Load**.
4. Review the parsed manifest in the detail sheet and confirm installation.
5. After editing your code, click **Reload** on the plugin card in the **Installed** tab to re-import with a fresh cache-busting query string.

Continue to the [Plugin SDK](/plugins/sdk/) guide to build your first plugin.