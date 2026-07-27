# Auto PiP - Automatic Picture-in-Picture Extension

[![Manifest V3](https://img.shields.io/badge/Manifest-V3-0064e0.svg)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![Version](https://img.shields.io/badge/version-1.0.0-black.svg)](manifest.json)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Browser](https://img.shields.io/badge/Browsers-Chrome%20%7C%20Edge%20%7C%20Arc-09090b.svg)](#installation)

**Auto PiP** is a modern, lightweight, Manifest V3 browser extension designed to automatically switch videos (YouTube, Twitch, Netflix, HTML5 players) into a floating **Picture-in-Picture (PiP)** window whenever you switch away from a video tab. 

Engineered with a native **MAIN World JavaScript prototype override**, Auto PiP bypasses browser transient user gesture errors (`NotAllowedError`), offering seamless, continuous background video playback across all Chromium-based browsers including **Google Chrome, Microsoft Edge, and Arc Browser**.

---

## 🌟 Key Features

* **Automatic Tab-Switching PiP**: Videos instantly pop out into a floating Picture-in-Picture window the moment you switch to another tab.
* **Native Engine Integration**: Uses `HTMLVideoElement.prototype.autoPictureInPicture` overrides in Chrome's `MAIN` world context for zero-latency, error-free transitions.
* **Persistent Multi-Tab Re-Entry**: Seamlessly re-arms Picture-in-Picture on tab return and tab loss without requiring manual play/pause clicks.
* **Cross-Platform Keyboard Shortcuts**: Press **`Alt + P`** (or **`Option + P`** on macOS) anytime to instantly toggle Picture-in-Picture on active video streams.
* **Customizable Scope**: Toggle between **All Websites** (YouTube, Twitch, Netflix, Vimeo, custom HTML5 videos) or **YouTube Only**.
* **Auto-Exit Mode**: Optional toggle to close the PiP window automatically when returning to the video tab.
* **Minimalist UI**: Features a sleek popup interface with floating glass capsule notification feedback.

---

## 🚀 Quick Installation

Follow these steps to install **Auto PiP** in your Chromium browser:

1. **Download or Clone the Repository**:
   ```bash
   git clone https://github.com/x-s-a/auto-pip.git
   ```
2. **Open Extensions Manager**:
   * **Google Chrome**: Navigate to `chrome://extensions`
   * **Microsoft Edge**: Navigate to `edge://extensions`
   * **Arc Browser**: Navigate to `arc://extensions`
3. **Enable Developer Mode**:
   * Toggle the **Developer mode** switch in the top-right corner of the Extensions page.
4. **Load Unpacked Extension**:
   * Click **Load unpacked** and select the extension directory folder.
5. **Start Watching**:
   * Open a video on [YouTube](https://www.youtube.com), play the video, and switch tabs!

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Platform | Action |
| :--- | :--- | :--- |
| `Alt + P` | Windows / Linux | Toggle Picture-in-Picture for active video |
| `Option + P` | macOS / Arc | Toggle Picture-in-Picture for active video |

> **Note**: In-page keyboard shortcuts automatically bypass active text fields (search bars, comment boxes) so your typing experience is never interrupted.

---

## 🏗️ Architecture & Technology Stack

Auto PiP is built according to modern **Chromium Extension Manifest V3** standards:

```
auto-pip/
├── manifest.json         # Manifest V3 configuration & permission declarations
├── background.js        # Background Service Worker for tab activation tracking
├── content_main.js      # MAIN world script enforcing native autoPictureInPicture
├── content.js           # ISOLATED content script managing storage & messaging
├── popup.html           # Minimalist extension popup UI
├── popup.css            # Hardware design system & glass capsule notifications
├── popup.js            # Safe UI interaction handler
└── icons/               # 100% compliant RGBA PNG icons (16x16, 48x48, 128x128)
```

### Technical Highlights:
* **MAIN World Execution (`content_main.js`)**: Injected at `document_start` to permanently enforce `video.autoPictureInPicture = true` and override `document.exitPictureInPicture()` against aggressive third-party page resets.
* **GPU Hardware Accelerated CSS**: Smooth 60fps animations with `transform: translateZ(0)` to eliminate hover flickering.
* **Null-Safe Event Handlers**: Defensive JS programming to prevent uncaught runtime exceptions.

---

## 🛠️ Configuration & Preferences

Open the **Auto PiP** extension popup from your browser toolbar to customize settings:

* **Auto Picture-in-Picture**: Enable or disable background tab-switching automation.
* **Auto-Exit on Return**: Choose whether to keep the PiP window floating or automatically exit upon returning to the video tab.
* **Scope Selector**: Switch between *All Sites* and *YouTube Only*.

---

## 📄 License

This project is open-source software licensed under the **[MIT License](LICENSE)**.

---

<p align="center">
  Built with precision for smooth, uninterrupted web video playback.
</p>
