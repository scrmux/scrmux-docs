---
title: AI, Sharing & Stats
description: Use Scrmux's native MCP server for AI agents, client-side WebSR super resolution, LLM OCR translation, limited-permission sharing, and live stream telemetry.
---

## MCP (Model Context Protocol) for AI Agents

Scrmux ships with an embedded **Streamable HTTP** `/mcp` endpoint, turning any connected Android device, desktop, or HDMI-IN feed into a real-time environment for vision-enabled LLMs and autonomous agents.

### Requirements

- **`ffmpeg`** installed and available in `PATH` on the Scrmux server.
- **`mcp_secret`** configured in `data/config.yml` (with `disable_mcp: false`).
- **HTTPS** strongly recommended when accessing `/mcp` across a network.

### Authentication

Every request to `/mcp` must include the bearer token header:

```http
Authorization: Bearer <mcp_secret>
```

## Limited-Permission Screen Sharing

Share any active device stream with others in a single click:

- Choose the exact permission scope (such as **view-only** or **view and input**) before generating the share link.
- Set time-limited link access as needed. Expiry prevents new connections but does not disconnect existing guests.
- Once your streaming session ends, the share link expires automatically.

## Client-Side WebSR Super Resolution

Upscale low-bitrate streams, soft text, or retro games directly inside your browser using **WebGPU / WebGL** shaders—with **zero additional GPU load on the server**.

- Powered by client-side shader models including **WebSR**, **ArtCNN**, and **Anime4K**.
- Requires an **HTTPS context** and a modern Chromium-based browser with WebGPU/WebGL support.

## Instant LLM OCR Translation

Select any region directly on the streaming canvas to extract and translate foreign text in real time—ideal for untranslated games, visual novels, or foreign streams.

- Text detection and recognition run client-side via **PaddleOCR (PP-OCR)** ONNX models (fetched dynamically by the browser from Hugging Face at runtime).
- Extracted text is forwarded to your configured OpenAI-compatible or custom **LLM endpoint** for translation.

## Stream Statistics Overlay

Click the **Statistics** button in the stream toolbar to toggle a live telemetry overlay updated approximately once per second.

| Metric | Availability | Description |
| :--- | :--- | :--- |
| **Source Resolution** | Always | Native width × height reported by the incoming video stream. |
| **SR Output & Render FPS** | When WebSR is active | Super-resolution output canvas size and completed shader render FPS (not display refresh FPS). |
| **Video Payload Bitrate** | Always | Incoming video stream bitrate. |
| **Decoded FPS** | Always | Frames decoded per second by WebCodecs (not display refresh FPS). |
| **RTT, RTP Loss & Jitter** | WebRTC | Transport network metrics reported by the browser's WebRTC stats API. |
| **Decoder Queue & Skips** | WebSocket | Pending frames in the decoder queue and client-side frame skips since the overlay was enabled. |
| **Control RTT** | WebSocket | Application-level round-trip time over the browser-to-Scrmux control connection (not end-to-end to the remote device). |

:::note
Any metric not provided by the active transport or browser is displayed as `—`.
:::