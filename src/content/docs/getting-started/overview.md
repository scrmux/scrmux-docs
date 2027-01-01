---
title: Overview & Prerequisites
description: Understand Scrmux's three-tier architecture, browser and server prerequisites, supported backends, and open-source acknowledgements.
---

**Scrmux** (**Scr**een **Mu**ltiple**x**er) is a unified, zero-client remote screen streaming hub built for both humans and AI agents. Shipped as a single binary, it aggregates physical Android devices, Redroid cloud phones, Sunshine/Wolf gaming rigs, headless Linux desktops, VNC hosts, and RK3588 HDMI capture feeds into one web dashboard.

## Architecture

Scrmux follows a three-tier architecture: **Browser Tabs (Clients)** ↔ **NEXUS (Scrmux Server / Multiplexer)** ↔ **`sdriver` (Target Devices)**.

<p align="center" style="margin: 1.5rem 0;">
  <img src="/images/architecture.svg" alt="Scrmux Architecture" style="width: 100%; border-radius: 14px;" />
</p>

- **Client ↔ NEXUS**: Streams low-latency video/audio and control packets over **WebRTC** or **WebSocket**.
- **NEXUS ↔ `sdriver`**: Connects to each target device using its native protocol (**scrcpy**, **Sunshine / Wolf GameStream**, **VNC**, **Linux capture**, or **RK3588 HDMI-IN**).

## Prerequisites

### 1. Browser Side (Client)

- **Modern Web Browser**: Chrome, Edge, Safari, or Firefox with **WebCodecs** hardware decoding support. Chrome or Chromium-based browsers are recommended for the best performance and compatibility.
- **HTTPS Context (Recommended)**: Required for **WebSR Super Resolution**, **Clipboard Sync**, **WebAuthn Passkeys**, and **WebSocket** streaming mode.

### 2. Server Side (Where Scrmux Runs)

Scrmux runs on Linux, Windows, macOS, Docker, and Termux (`amd64` and `arm64`). Prepare the runtime dependencies matching the backends you plan to host:

:::note
For **all** target backends, **`ffmpeg`** is required in `PATH` if you want to enable the `/mcp` endpoint and audio transcoding.
:::

| Target Backend | Server Requirements |
| :--- | :--- |
| **Android (`scrcpy`)** | `adb` (`android-tools`) in `PATH` (if missing, Scrmux attempts to download it automatically). Devices without an Opus encoder also need `ffmpeg` with AAC decoding and `libopus` encoding for 48 kHz stereo AAC-LC audio fallback. |
| **GameStream (`Sunshine` / `Wolf`), VNC** | `ffmpeg` in `PATH`. |
| **Linux Virtual Desktop** | `xvfb`, `ffmpeg`, `xfce4`, `sway`, `wf-recorder`, and `seatd` (plus `uinput` permissions for input injection). |
| **RK3588 HDMI-IN** | Armbian / Rockchip vendor kernel with `rk3588-hdmirx` and `raw_gadget` enabled. See [RK3588 HDMI-IN](/backends/rk3588-hdmirx/). |

### 3. Target Device Side

- **Android**: No app installation needed—simply enable **Developer Options → USB Debugging** or **Wireless Debugging**.
- **PC / Cloud Gaming Host**: [Sunshine](https://github.com/LizardByte/Sunshine) or [Wolf](https://games-on-whales.github.io/wolf/) installed and running.
- **HDMI Source (RK3588)**: Any standard HDMI output device (console, PC, camera) wired into the board's HDMI-IN port.

## Acknowledgements

Scrmux builds upon and integrates the following open-source projects, models, and runtimes:

- **[scrcpy](https://github.com/Genymobile/scrcpy)** — Pre-built `scrcpy-server` binary for Android capture and control.
- **[Pion WebRTC](https://github.com/pion/webrtc)** — Pure Go WebRTC implementation for real-time media and data transport.
- **[WebSR](https://github.com/sb2702/websr)**, **[ArtCNN](https://github.com/Artoriuz/ArtCNN)**, and **[Anime4K](https://github.com/bloc97/anime4k)** — Client-side super-resolution shaders and pre-trained weights.
- **[PaddleOCR (PP-OCR)](https://github.com/PaddlePaddle/PaddleOCR)** — Text detection and recognition models for client-side OCR translation.
- **[NS-PC-Control](https://github.com/Dycool/NS-PC-Control)** — NS Pro 2 gamepad protocol reference.

## License

Scrmux is licensed under the **GNU Affero General Public License v3.0 or later (`AGPL-3.0-or-later`)**.