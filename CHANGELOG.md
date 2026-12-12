# Changelog

All notable changes to the **LumenBar** landing page will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [1.0.0] - 2026-12-13

### Added
- **落地页首发 / Initial landing page**: 全程静态的单页介绍站，包含首屏可交互的 Windows 11 任务栏装置、三种形态的宽度标尺、六种光谱放映台、逐字扫光歌词、可拖动的多音源胶囊、参数与渲染栈、十种手势速查、三步安装与下载卡、三版更新日志。
- **真实交互 / Real interactions**: 右键或点 ↑ 从光条上方展开光学控制面板（布局 / 光谱 / 细节开关 / 灵敏度 / 配色 / 歌词 / 系统），点频谱切换六种光学样式，滚轮切换媒体应用，音源胶囊可拖动调音量与静音。
- **滚动叙事 / Scroll narrative**: 首屏 115% 滚动距离的景深（壁纸慢移、标题收拢、光带张开）、区块按内容出场、数字滚到位才计数。
- **降级与可达性 / Fallbacks**: `prefers-reduced-motion` 与 `?static=1` 均退化为静态排版；GSAP 与 ScrollTrigger 固定版本随仓库分发，可离线打开。
- **自动部署 / Auto deploy**: 推送 `main` 即由 GitHub Actions 发布到 GitHub Pages。
