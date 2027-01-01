---
title: RK3588 HDMI-IN
description: Hardware-accelerated HDMI capture and USB OTG controller/HID emulation on Rockchip RK3588 boards such as Orange Pi 5 Plus.
---

Scrmux supports direct hardware HDMI-IN capture and USB OTG input/audio passthrough on Rockchip RK3588 single-board computers, turning any HDMI source (game console, PC, camera) into a low-latency web-accessible KVM or remote console.

- **Tested environment**: Orange Pi 5 Plus running Armbian with the vendor kernel (`rk3588-hdmirx` enabled).
- **Demo video**: [Watch on YouTube](https://youtu.be/kn8kN61Rjzk)
- **Driver documentation**: [`sdriver/rockchip-hdmirx`](https://github.com/scrmux/scrmux/tree/main/sdriver/rockchip-hdmirx)

## Capabilities

| Category | Supported Features |
| :--- | :--- |
| **Video** | Low-latency hardware-encoded H.264 / H.265 via Rockchip MPP |
| **Input & Control** | OTG Pro 2 Controller (NS Pro 2 gamepad protocol), Keyboard, Mouse |
| **Audio** | USB Audio / optional Bluetooth A2DP Audio |

## Prerequisites

1. An RK3588 board with an HDMI-IN port running an Armbian / Rockchip vendor kernel with `rk3588-hdmirx` enabled.
2. Any standard HDMI output device (console, PC, camera, etc.) connected to the board's HDMI-IN port.
3. The `raw_gadget` kernel module loaded on the host for USB OTG HID / controller emulation:

```bash
sudo modprobe raw_gadget
```

4. Rockchip MPP library present on the host (e.g., `/usr/lib/jellyfin-ffmpeg/lib/librockchip_mpp.so.0` mapped into the container).

## Docker Compose Configuration

Use the following `docker-compose.yml` to expose hardware encoding, HDMI-IN video capture, and USB OTG gadget devices to Scrmux:

```yaml
services:
  scrmux:
    image: dukihiroi/scrmux:latest
    container_name: scrmux
    network_mode: host
    restart: unless-stopped
    user: "0:0"
    cap_add:
      - NET_ADMIN
      - NET_RAW
    devices:
      - /dev/dri:/dev/dri
      # Required for RK3588 HDMI-IN and USB Audio / Control
      - /dev/mpp_service:/dev/mpp_service
      - /dev/dma_heap:/dev/dma_heap
      - /dev/video0:/dev/video0
      # Some systems do not auto-load this module; run: sudo modprobe raw_gadget
      - /dev/raw-gadget:/dev/raw-gadget
      # Optional
      - /dev/rga:/dev/rga
    volumes:
      - /dev/bus/usb:/dev/bus/usb
      - ./data:/data
      - /lib/modules:/lib/modules:ro
      # Required for RK3588 Hardware Encoding
      - /usr/lib/jellyfin-ffmpeg/lib/librockchip_mpp.so.0:/usr/lib/aarch64-linux-gnu/librockchip_mpp.so.1:ro
      # Optional: Enable Bluetooth A2DP Audio
      # - /run/dbus/system_bus_socket:/run/dbus/system_bus_socket
      # - /etc/bluetooth/main.conf:/etc/bluetooth/main.conf:ro
    # Optional: Allow detecting host bluetoothd arguments
    # pid: host
    # Required for RK3588 Hardware Encoding
    security_opt:
      - systempaths=unconfined
    environment:
      - TLS=true
      - LISTEN=0.0.0.0:8081
```

:::tip
Verify that the container can access MPP and `/dev/video0` cleanly after startup:

```bash
docker logs -f --tail 50 scrmux
```

Running binary directly with **sudo** is recommended. **BLE wakeup for NS2 might not work without sudo**.
:::