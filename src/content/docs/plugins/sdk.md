---
title: Plugin SDK
description: Build custom Scrmux plugins with definePlugin(), simplified permissions, lifecycle hooks, input arbitration, and the ctx runtime API.
---

Scrmux plugins are standard browser ES modules exported via `definePlugin()`. A plugin can run globally across the dashboard or mount automatically whenever a matching streaming session starts.

## Quick Example

```js
import { definePlugin, PERMISSIONS } from '/static/sdk/index.js';

export default definePlugin({
  id: 'com.example.resolution-badge',
  name: 'Resolution Badge',
  version: '1.0.0',
  description: 'Displays the live stream resolution in an overlay.',
  author: 'your-name',
  permissions: [PERMISSIONS.UI],
  match: {
    // Optional: restrict to specific platforms, protocols, or abilities
    protocols: ['webrtc', 'websocket'],
  },
  toolbarButtons: [
    {
      id: 'toggleResBadge',
      title: 'Toggle Resolution Badge',
    },
  ],
  settings: [
    {
      key: 'showByDefault',
      type: 'boolean',
      label: 'Show on connect',
      default: true,
    },
  ],

  setup(ctx) {
    const overlay = ctx.ui.createOverlay('res-badge-overlay');
    const pill = document.createElement('div');
    pill.style.cssText = 'position:absolute;top:12px;left:12px;padding:4px 8px;background:#000a;color:#fff;border-radius:6px;font:12px monospace;';
    overlay.appendChild(pill);

    let visible = Boolean(ctx.storage.get('showByDefault'));
    overlay.hidden = !visible;

    ctx.ui.addButton({
      id: 'toggleResBadge',
      onClick: () => {
        visible = !visible;
        overlay.hidden = !visible;
      },
    });

    // Immediately receives current resolution if available, and auto-unsubscribes on unmount
    ctx.screen.onResolutionChange(({ width, height }) => {
      pill.textContent = `${width} ×${height}`;
    });

    ctx.storage.onChange(({ key, newValue }) => {
      if (key === 'showByDefault') {
        visible = Boolean(newValue);
        overlay.hidden = !visible;
      }
    });

    ctx.onCleanup(() => {
      // Optional custom teardown; overlays, styles, buttons, and signal-bound listeners clean up automatically
    });
  },
});
```

## Plugin Definition Fields

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Unique plugin identifier (reverse-domain recommended, e.g., `com.author.my-plugin`). External plugins cannot use the reserved `scrmux.builtin.*` prefix. |
| `setup(ctx)` | `(ctx) => void \| Promise<void>` | Yes | Lifecycle entry point executed when the plugin mounts. |
| `name` | `string` | Recommended | Human-readable display name. |
| `version` | `string` | Recommended | Semantic version string (e.g., `1.2.0`). |
| `description` | `string` | Optional | Short summary shown in the Plugin Store. |
| `author` | `string` | Optional | Author name or handle. |
| `sdkVersion` | `string` | Optional | Target SDK version used for compatibility checks. |
| `scope` | `'session' \| 'global'` | Optional | Defaults to `'session'` (mounts only during eligible streaming sessions). Set `'global'` to stay mounted across the entire app lifecycle. |
| `permissions` | `string[]` | Optional | Capabilities requested by the plugin (see Permissions below). |
| `match` | `object` | Optional | Capability filter for session-scoped plugins: `{ platforms?: string[], abilities?: string[], protocols?: string[], requiredPermissionMask?: number }`. |
| `exclusiveSlot` / `exclusiveSlots` | `string \| string[]` | Optional | Enabling this plugin automatically disables other external plugins claiming the same slot (useful for themes or mutually exclusive tools). |
| `toolbarButtons` | `Array<{ id, title?, titleKey?, iconPath?, icon?, toggle? }>` | Optional | Declares toolbar button metadata upfront so the toolbar layout organizer recognizes buttons even before mount. |
| `settings` | `Array<SettingField>` | Optional | Declarative settings schema rendered automatically in the Plugin Store settings dialog. Supported `type` values: `text`, `number`, `password`, `boolean`, `select`, `textarea`. |

## Permissions Model

Scrmux uses a concise, coarse-grained permission model exported via `PERMISSIONS`:

| Constant | Value | Scope |
| :--- | :--- | :--- |
| `PERMISSIONS.INPUT` | `'input'` | Send mouse, keyboard, touch, scroll, rotate, gamepad, pen, and UHID packets; access input surface and pointer lock. |
| `PERMISSIONS.CLIPBOARD` | `'clipboard'` | Read from and write to the remote device clipboard. |
| `PERMISSIONS.SCREEN` | `'screen'` | Access remote/SR canvases, control WebSR stats, and access the `StreamWorker`. |
| `PERMISSIONS.UI` | `'ui'` | Add toolbar buttons, customize floating toolbar styles/chrome/layout, create overlays, and inject CSS. |
| `PERMISSIONS.NETWORK` | `'network'` | Send/receive custom opcodes (`0x80`–`0xFE`) and send raw binary packets. |
| `PERMISSIONS.STORAGE` | `'storage'` | Read/write isolated per-plugin local storage (**granted by default**—no need to declare). |
| `PERMISSIONS.SYSTEM` | `'system'` | Internal host system calls (such as `screen.syncInputSurfaceBounds()`). |

:::note[Legacy Permission Compatibility]
Older granular permission strings (such as `input:mouse`, `ui:toolbar`, `clipboard:read`, `screen:read`, `net:custom`) are automatically mapped to the new coarse-grained permissions at runtime with a deprecation warning.
:::

## Runtime Context (`ctx`) Reference

### Lifecycle

- `ctx.pluginId`: The plugin's `id`.
- `ctx.signal`: An `AbortSignal` aborted automatically when the plugin unmounts or the session ends. Pass it to `addEventListener`, `fetch`, or timers.
- `ctx.onCleanup(fn)`: Register a teardown callback executed in LIFO order on unmount.

### Screen (`ctx.screen`)

| Method | Permission | Description |
| :--- | :--- | :--- |
| `getRemoteCanvas()` / `getSrCanvas()` | `screen` | Access the underlying remote or super-resolution `<canvas>`. |
| `getInputSurface()` | `input` | Access the DOM element receiving pointer/touch events. |
| `getContainer()` | None | Access the `#screen-container` wrapper element. |
| `normalizeCoords(clientX, clientY)` | None | Convert viewport pointer coordinates into normalized remote screen coordinates. |
| `getVideoResolution()` | None | Read the current `{ width, height }` video resolution. |
| `onResolutionChange(cb, { immediate = true })` | None | Subscribe to stream resolution changes (auto-cleans up on `ctx.signal`). |
| `requestFullscreen()` / `exitPointerLock()` / `isPointerLocked()` | None | Fullscreen and pointer-lock state helpers. |
| `requestPointerLock()` | `input` | Request browser pointer lock on the input surface. |
| `getSrStats()` | None | Query current WebSR `{ fps, outputResolution }`. |
| `setSrStatsEnabled(bool)` / `requestSrStats()` | `screen` | Control WebSR telemetry reporting. |

### Network & Input Packets (`ctx.net`)

| Method | Permission | Description |
| :--- | :--- | :--- |
| `getProtocol()` / `getSessionId()` / `getCapabilities()` | None | Inspect current transport (`'webrtc'` or `'websocket'`), session ID, and remote capabilities. |
| `sendMouse(action, dx, dy, buttons?, wheelX?, wheelY?)` | `input` | Send a relative mouse event packet (`0x01`). |
| `sendKeyboard(action, keyCode, repeat?, modifiers?)` | `input` | Send a keyboard event packet (`0x00`). |
| `sendTouch(action, ptrId, x, y, pressure?, buttons?)` | `input` | Send a multi-touch packet (`0x02`). |
| `sendScroll(x, y, hScroll, vScroll, buttons?)` | `input` | Send a scroll packet (`0x03`). |
| `sendPen({ action, toolType?, buttons?, posX?, posY?, pressure?, rotation?, tilt? })` | `input` | Send a 13-byte stylus/pen packet (`0x04`). |
| `sendRotate()` | `input` | Request screen rotation (`0x0B`). |
| `sendGamepad({ controllerNumber?, activeMask?, buttons?, lt?, rt?, lx?, ly?, rx?, ry? })` | `input` | Send a gamepad state packet (`0x20`). |
| `sendUHID(packet)` | `input` | Send a pre-encoded UHID binary report. |
| `getClipboard(copyKey?)` / `setClipboard(text, paste?)` | `clipboard` | Sync clipboard with the remote device. |
| `sendCustom(opcode, payload, ordered?)` / `onCustomPacket(opcode, cb)` | `network` | Exchange custom binary messages in the `0x80`–`0xFE` opcode range. |
| `sendRaw(packet, ordered?)` | `network` | Send an arbitrary raw binary buffer over the active transport. |
| `ping(timeoutMs?)` / `requestRemoteRTT()` / `getWebRTCStats()` | None | Measure control-channel RTT or fetch WebRTC `RTCStatsReport`. |

### UI & Floating Toolbar (`ctx.ui`)

- `ctx.ui.toast(message, duration?)`: Show a brief toast notification.
- `ctx.ui.onConfigure(cb)`: Register a custom settings UI handler invoked when the user clicks the gear icon in the Plugin Store.
- `ctx.ui.addButton(options)` (`ui`): Bind a button to the floating toolbar (auto-removed on unmount).
- `ctx.ui.createOverlay(className?)` (`ui`): Mount a pointer-transparent overlay `<div>` above the screen canvas (auto-removed on unmount).
- `ctx.ui.injectStyle(cssText)` / `ctx.ui.injectStyleUrl(url)` (`ui`): Inject scoped or global stylesheets (auto-removed on unmount).
- `ctx.ui.toolbar.*` (`ui`): Control the floating toolbar (`getToolbarState`, `setVars`, `addClass`, `removeClass`, `addChrome`, `setOrientation`, `setAnchor`, `setPosition`, `setDraggable`, `on`)—all applied variables, classes, and chrome elements roll back automatically on unmount.
- `ctx.ui.getToolbarLayout()` / `setToolbarLayout(tokens)` / `resetToolbarLayout()` (`ui`): Read or edit toolbar button ordering, separators, and fold groups.

### Input Slots, Services, Storage & Session

- **`ctx.input`**: Arbitrate mutually exclusive input modes (default slot: `'pointer'`): `registerMode(modeId, { onActivate, onDeactivate }, slotName?)`, `getActiveMode(slotName?)`, `onSlotChange(slotName, listener)`.
- **`ctx.services`**: Cross-plugin RPC and pub/sub bus: `register(name, handler)`, `has(name)`, `invoke(name, ...args)`, `invokeStrict(name, ...args)`, `emit(event, payload)`, `on(event, listener)`.
- **`ctx.storage`**: Isolated key-value persistence with cross-tab sync and automatic fallback to `manifest.settings` defaults: `get(key, defaultValue?)`, `set(key, value)`, `remove(key)`, `getAll()`, `clear()`, `onChange(cb)`.
- **`ctx.session`**: Read session metadata and lifecycle state (`idle` / `loading` / `streaming` / `no-signal`): `getConfigValue(key)`, `getCurrentDeviceUUID()`, `getStreamWorker()` (`screen`), `getState()`, `getRemoteStats()`, `onStateChange(cb, { immediate = true })`.
- **`ctx.i18n`**: `t(key, paramsOrFallback?, fallback?)` for host localization with graceful fallback strings.