<div align="center">
  <h1>LumenBar · 官方向导页</h1>
  <p><strong>极简高颜值的 Windows 11 任务栏光学音频频谱与媒体控制条介绍网站</strong></p>
  <p>
    <a href="https://kong-shou.github.io/lumen-bar-web/"><img src="https://img.shields.io/badge/Live-GitHub%20Pages-6C5CE7?style=flat-square" alt="Live Demo" /></a>
    <img src="https://img.shields.io/badge/Stack-Pure%20HTML%20%2F%20CSS%20%2F%20JS-0078D4?style=flat-square" alt="Pure Static" />
    <img src="https://img.shields.io/badge/Dependencies-Zero-2ECC71?style=flat-square" alt="Zero Dependencies" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License" /></a>
  </p>
  <p>简体中文 · <a href="README.en.md">English</a></p>
</div>

**在线访问：<https://kong-shou.github.io/lumen-bar-web/>**

---

## 项目简介

本仓库为 [LumenBar](https://github.com/kong-shou/lumen-bar)（纯 Rust + Win32 / Direct3D 11 / Direct2D 1 / DirectComposition 编写的 Windows 11 任务栏光学音频频谱与媒体控制条）的官方介绍与交互体验站点。

站点采用**纯静态、零外部依赖、零构建工具**实现，支持直接离线双击打开，并随 `main` 分支推送自动通过 GitHub Actions 部署至 GitHub Pages。

## 核心亮点

- **交互式 Windows 11 任务栏模拟器**：内置实时 48 频段程序化频谱、6 种光学频谱样式、4 套与主程序 `src/media/mod.rs` 完全一致的光学配色、3 种布局形变（标准平铺 / 光学主角 / 极简紧凑）、顺时针流光边框进度与双语逐字卡拉 OK 歌词。
- **实体光学右键控制面板 & 多音源抽屉**：右键光条即可呼出模拟 Direct2D 实体控制面板；支持展开多音源音量胶囊，直接拖动滑轨调音、滚轮微调与点击静音。
- **可选 Web Audio 模拟节拍音效**：无外部音频文件依赖，一键开启轻柔合成器节拍与星夜拨弦。
- **六重光学频谱实时画廊**：6 张动态玻璃卡片同步渲染全部 6 种光学频谱，点击即可实时切换顶部任务栏模拟器。
- **完整手势速查与一键复制构建命令**：涵盖 LumenBar v0.3.0 全部交互手势、GitHub Releases 直链下载（含 `.zip.sha256` 校验）与 PowerShell 源码构建步骤。
- **无障碍与静态降级**：自动遵循 `prefers-reduced-motion: reduce`，亦支持在 URL 后追加 `?static=1` 进入静态渲染模式。

## 目录结构

```text
lumen-bar-web/
├── index.html                   # 语义化页面结构、交互式任务栏舞台与内容区块
├── style.css                    # 光学玻璃设计系统、动态主题变量与响应式布局
├── main.js                      # 48 频段光学频谱渲染、歌词扫光、右键面板与 Web Audio 节拍
├── .github/workflows/pages.yml  # GitHub Pages 自动部署工作流
├── CHANGELOG.md                 # 站点版本更新日志
├── README.md                    # 简体中文说明
├── README.en.md                 # English documentation
└── LICENSE                      # MIT 开源协议
```

## 本地预览

直接双击 `index.html`，或在项目目录启动本地静态服务：

```powershell
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```

## 主程序下载

- 最新发布版：<https://github.com/kong-shou/lumen-bar/releases/latest/download/lumen-bar-windows-x64.zip>
- SHA-256 校验：<https://github.com/kong-shou/lumen-bar/releases/latest/download/lumen-bar-windows-x64.zip.sha256>
- 全部历史版本：<https://github.com/kong-shou/lumen-bar/releases>

## 开源协议

本项目基于 [MIT License](LICENSE) 开源。
