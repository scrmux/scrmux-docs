---
title: Linux Desktop & VNC
description: Stream headless Linux desktops (Xvfb, Xorg, Sway) and standard VNC servers through Scrmux.
---

Scrmux can spawn and stream headless Linux virtual desktops directly on the host machine, as well as relay standard VNC servers over H.264 / H.265 to the browser.

## Capabilities Comparison

| Backend | Video | Input & Control | Notes |
| :--- | :--- | :--- | :--- |
| **Linux (`Xvfb` / `Xorg` / `Sway`)** | H.264 / H.265 (GPU accelerated on Xorg / Sway) | Mouse, Keyboard, Touch (`uinput` / `seatd`) | Experimental / needs maintenance |
| **VNC** | H.264 / H.265 | Mouse, Keyboard | Relays any standard VNC server |

## Linux Virtual Desktop

### Server Dependencies

Install the required display server, compositor, and capture tools on Debian / Ubuntu:

```bash
sudo apt update && sudo apt install -y xvfb ffmpeg xfce4 sway wf-recorder seatd
```

### Runtime Notes

- **Xorg mode** may require running Scrmux as `root` depending on your system's display/GPU permissions.
- **Sway mode** relies on `wf-recorder` for hardware-accelerated Wayland screen capture.
- **Input passthrough** (keyboard, mouse, and touch injection) requires the `uinput` kernel module and proper `seatd` permissions.

:::caution
The headless Linux virtual desktop backend is currently marked as needing active maintenance. Behavior may vary across distributions and compositor versions.
:::

## VNC Backend

The VNC backend transcodes a remote VNC framebuffer into an H.264 / H.265 video stream for smooth browser playback.

### Prerequisites

- `ffmpeg` installed and available in `PATH` on the Scrmux server.
- Network reachability from the Scrmux server to the target VNC host and port.