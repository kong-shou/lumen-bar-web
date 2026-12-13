# Changelog

All notable changes to the **LumenBar** landing page will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0] - 2026-12-12

### Added
- **全新光学玻璃单页重制 / Full Optical Glass Redesign**: 完全重构 `index.html`、`style.css` 与 `main.js`，全面对齐 LumenBar v0.3.0 的原生视觉语言与功能特性。
- **交互式 Windows 11 任务栏模拟器 / Interactive Taskbar Simulator**: 支持 48 频段实时频谱、6 种光学频谱样式、4 套光学配色（含封面动态取色）、3 种布局形态、顺时针流光边框进度、双语逐字卡拉 OK 歌词（行内 / 上方悬浮 / 关闭）、多音源拖动混音抽屉及右键实体光学控制面板。
- **可选 Web Audio 模拟节拍音效 / Optional Web Audio Synth Beat**: 零外部音频文件依赖，支持一键开启轻柔合成器节拍与星夜拨弦。
- **六重光学频谱实时画廊 / Live 6-Style Spectrum Gallery**: 6 张动态玻璃卡片同步渲染全部光学频谱样式，点击可实时联动顶部任务栏模拟器。
- **双语文档补齐 / Bilingual Documentation**: 新增 `README.en.md`，并更新 `README.md` 与 GitHub Pages 自动部署工作流。

### Changed
- **彻底零依赖化 / Zero External Dependencies**: 移除旧版 `vendor/` 第三方动画库与旧预览图，改用纯原生 HTML5 / CSS3 / Canvas 2D / Web Audio API 实现，支持直接离线双击打开并保持 `prefers-reduced-motion` 与 `?static=1` 静态降级。

## [1.0.0] - 2026-12-13

### Added
- **落地页首发 / Initial landing page**: 全程静态的单页介绍站，包含首屏可交互的 Windows 11 任务栏装置、三种形态的宽度标尺、六种光谱放映台、逐字扫光歌词、可拖动的多音源胶囊、参数与渲染栈、十种手势速查、三步安装与下载卡、三版更新日志。
- **真实交互 / Real interactions**: 右键或点 ↑ 从光条上方展开光学控制面板（布局 / 光谱 / 细节开关 / 灵敏度 / 配色 / 歌词 / 系统），点频谱切换六种光学样式，滚轮切换媒体应用，音源胶囊可拖动调音量与静音。
- **滚动叙事 / Scroll narrative**: 首屏 115% 滚动距离的景深（壁纸慢移、标题收拢、光带张开）、区块按内容出场、数字滚到位才计数。
- **降级与可达性 / Fallbacks**: `prefers-reduced-motion` 与 `?static=1` 均退化为静态排版；GSAP 与 ScrollTrigger 固定版本随仓库分发，可离线打开。
- **自动部署 / Auto deploy**: 推送 `main` 即由 GitHub Actions 发布到 GitHub Pages。
