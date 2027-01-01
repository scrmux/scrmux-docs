---
title: Android (scrcpy)
description: Stream and control physical Android devices or Redroid cloud phones over USB or Wireless Debugging with scrcpy.
---

Scrmux integrates a pre-built `scrcpy-server` binary to capture and control Android devices directly from your browser—**no app installation is required on the phone**.

## Capabilities

| Category | Supported Features |
| :--- | :--- |
| **Video & Audio** | Low-latency H.264 / H.265 video + Opus audio (with AAC-LC fallback) |
| **Input & Control** | Multi-touch with pressure, UHID Mouse, Keyboard, and Gamepad |
| **Extras** | Bidirectional File Transfer, Clipboard Sync, Web Shell |

## Prerequisites

### Server Side

- **`adb` (`android-tools`)** in your `PATH`. If missing, Scrmux attempts to download it automatically.
- **`ffmpeg`** (optional for audio fallback): Devices without a native Opus encoder require `ffmpeg` with AAC decoding and `libopus` encoding in `PATH`; otherwise audio is disabled. The AAC fallback supports 48 kHz stereo AAC-LC.

On Debian / Ubuntu:

```bash
sudo apt update && sudo apt install -y adb ffmpeg
```

### Android Device Side

1. Open **Settings → About phone** and tap **Build number** seven times to enable **Developer Options**.
2. Go to **Developer Options** and enable **USB debugging** (for wired connections) or **Wireless debugging** (for LAN connections).

## Wireless Pairing & Connection

### Option 1: Pair via Web Console (Recommended)

1. In the Scrmux console under the **Add Device** group, select **Android Device**.
2. Follow the instructions. You can also enter device IP and Port manually.

:::note
- If an Android was already paired, you can `skip to connect`.
- Discovery of a connection service does not confirm that pairing succeeded.
- The connection port may differ from the pairing port.
- Connection services matching online `adb devices` entries are marked **Connected** and listed last. Refresh the list to update their status.
:::


### Option 2: Pair via CLI

You can also pair and connect directly on the server host before opening Scrmux:

```bash
adb pair <device-ip>:<pairing-port>
adb connect <device-ip>:<connect-port>
```

## File Transfer & Web Shell

- **Upload files**: Drag and drop files directly onto the streaming canvas to save them to `/sdcard/Download`. Dropped `.apk` files are installed automatically.
- **Browse & download**: Open the sidebar **File Explorer** to navigate device storage and download files to your computer.
- **Web Shell**: Access an interactive ADB shell directly inside the browser.

## Device Discovery & Addressing Notes

- Scrmux reads Android devices directly from ADB without distinguishing between USB and wireless transports. Previously saved devices remain listed as offline until removed, and reappear after refresh once reported by ADB again.
- Discovery queries multicast-capable network interfaces over both IPv4 and IPv6 (link-local IPv6 addresses include an interface zone).
- Addresses advertised by the same Android mDNS service are grouped together. Pairing and connection try IPv4 first, then fall back to IPv6 on transport errors (not on authentication errors such as an incorrect pairing code). Manual entry uses only the supplied address.
- The main device list identifies Android devices by **ADB serial**, not by display name, and does not merge existing records.