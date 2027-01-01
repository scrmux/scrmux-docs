---
title: GameStream (Sunshine / Wolf)
description: Connect to Sunshine or Games on Whales Wolf hosts for low-latency PC and cloud gaming streaming in the browser.
---

Scrmux acts as a zero-client web receiver for **Sunshine** and **Wolf** GameStream hosts, allowing you to stream desktop and gaming rigs directly in a browser tab.

## Capabilities

| Category | Supported Features |
| :--- | :--- |
| **Video & Audio** | Low-latency H.264 / H.265 / AV1 video + Audio |
| **Input & Control** | Mouse, Keyboard, Touch, Gamepad, Pen / Stylus |
| **Discovery** | Automatic mDNS host discovery + manual IP/port entry |

## Prerequisites

- **Server Side**: `ffmpeg` installed in `PATH` (also required if you use MCP endpoints).
- **Host Side**: [Sunshine](https://github.com/LizardByte/Sunshine) or [Wolf](https://games-on-whales.github.io/wolf/) installed and running on the target PC or container host.

## Pairing a Host

1. Open the Scrmux console and select **GameStream Pair**.
2. Click your host from the mDNS discovery list, or expand the manual entry section and enter the host's IP address and port (default: `47989`).
3. Enter the four-digit PIN shown in Scrmux into the Sunshine / Wolf web UI while Scrmux waits for pairing to complete.

## Enabling AV1 Streaming

To stream in AV1:

1. Open the device-specific video codec settings in Scrmux and select **AV1**.
2. Ensure both sides meet the requirements:
   - The Sunshine / Wolf host must advertise **AV1 Main 8-bit** support.
   - Your browser must support AV1 decoding for the selected transport (**WebRTC** or **WebSocket**).
