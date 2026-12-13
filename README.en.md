<div align="center">
  <h1>LumenBar · Official Showcase</h1>
  <p><strong>Interactive landing page for LumenBar — an ultra-lightweight Windows 11 taskbar optical audio spectrum & media strip</strong></p>
  <p>
    <a href="https://kong-shou.github.io/lumen-bar-web/"><img src="https://img.shields.io/badge/Live-GitHub%20Pages-6C5CE7?style=flat-square" alt="Live Demo" /></a>
    <img src="https://img.shields.io/badge/Stack-Pure%20HTML%20%2F%20CSS%20%2F%20JS-0078D4?style=flat-square" alt="Pure Static" />
    <img src="https://img.shields.io/badge/Dependencies-Zero-2ECC71?style=flat-square" alt="Zero Dependencies" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License" /></a>
  </p>
  <p><a href="README.md">简体中文</a> · English</p>
</div>

**Live Site: <https://kong-shou.github.io/lumen-bar-web/>**

---

## Overview

This repository hosts the official showcase and interactive demo site for [LumenBar](https://github.com/kong-shou/lumen-bar), a pure Rust + Win32 / Direct3D 11 / Direct2D 1 / DirectComposition Windows 11 taskbar optical audio spectrum and media control strip.

Built with **pure HTML5, CSS3, and Vanilla JavaScript** — zero external libraries, zero build steps, offline-ready, and automatically deployed to GitHub Pages via GitHub Actions on every push to `main`.

## Highlights

- **Interactive Windows 11 Taskbar Simulator**: Real-time 48-band procedural spectrum, all 6 optical visualizer styles, 4 optical color palettes matched directly to `src/media/mod.rs`, 3 morphing layout modes (`Standard`, `OpticalFocus`, `Compact`), clockwise optical border progress, and bilingual word-by-word karaoke lyrics.
- **Optical Right-Click Panel & Multi-Source Drawer**: Right-click the strip to open the simulated Direct2D opaque control panel, or expand the inline audio mixer drawer with drag-slider volume, wheel fine-tuning, and click-to-mute.
- **Optional Web Audio Synth Beat**: Zero external audio files — toggle a gentle procedural beat synchronized with the visualizer.
- **Live 6-Style Spectrum Gallery**: Six live Canvas 2D glass cards previewing all visualizers simultaneously; click any card to switch the hero taskbar strip.
- **Download & Source Build**: Direct links to the latest `lumen-bar-windows-x64.zip` release, `.sha256` checksum, and copyable PowerShell build instructions.
- **Accessibility & Static Fallback**: Respects `prefers-reduced-motion: reduce` and supports `?static=1` for static snapshots.

## Local Preview

Open `index.html` directly in a browser, or run a local static server:

```powershell
python -m http.server 8080
# Open http://localhost:8080
```

## License

Released under the [MIT License](LICENSE).
