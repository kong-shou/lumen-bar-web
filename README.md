# LumenBar · 介绍页

LumenBar 的官方向导页面：一条能交互的任务栏光条、六种光谱放映台、歌词扫光与多音源演示。纯静态，零构建，可离线打开。

**线上地址：<https://kong-shou.github.io/lumen-bar-web/>**

![LumenBar 介绍页](docs/preview.jpg)

## 关于 LumenBar

[LumenBar](https://github.com/kong-shou/lumen-bar) 是一款用纯 **Rust** 与 **Win32 / Direct3D 11 / Direct2D 1 / DirectComposition** 编写的 Windows 11 任务栏光学音频频谱与媒体控制条：原生停靠在任务栏空白区，把实时 48 频段音频频谱、光学流光进度、多音源音量与逐字双语歌词收进一个圆角光条里。发布版单文件约 2 MB，零 WebView、零前端框架。

- 下载：<https://github.com/kong-shou/lumen-bar/releases/latest/download/lumen-bar-windows-x64.zip>
- 校验：同目录下的 `.zip.sha256`
- 更新日志：<https://github.com/kong-shou/lumen-bar/blob/main/CHANGELOG.md>

## 页面结构

```text
lumen-bar-web/
├── index.html          # 全部文案与结构
├── style.css           # 设计语言：暗底 + 金→紫→蓝极光渐变 + 玻璃光条
├── main.js             # 48 频段模拟频谱、6 种光学样式、控制面板、音源抽屉
├── vendor/             # GSAP 3.12.5 + ScrollTrigger（固定版本，离线可用）
└── docs/preview.jpg    # 分享卡 / README 预览图
```

## 本地预览

直接双击 `index.html`，或在该目录起一个静态服务：

```powershell
python -m http.server 8080
# 打开 http://localhost:8080
```

## 交互

| 位置 | 动作 | 效果 |
| --- | --- | --- |
| 首屏光条 | 右键 / 点 ↑ | 从光条上方展开光学控制面板（布局、光谱、细节、配色、歌词、系统） |
| 首屏光条 | 点频谱 / 滚轮 | 切换 6 种光谱样式 |
| 首屏光条 | 点封面 / 播放键 | 切歌条目、播放暂停状态 |
| 01 形态 | 悬停任意一行 | 首屏光条同步切到该宽度（456 / 236 / 156） |
| 02 光谱 | 点任意卡片 | 上方放映台与首屏光条一起换样式 |
| 03 歌词 | 行内 / 悬浮 / 关闭 | 切换扫光歌词的落点 |
| 04 音源 | 拖动胶囊 / 滚轮 / 点喇叭 | 调音量、静音 |

## 无障碍与降级

- `prefers-reduced-motion: reduce`：关闭滚动动效与逐帧绘制，只留静态画面。
- 地址后加 `?static=1`：跳过所有动画与固定舞台，适合截图、打印或视觉比对。

## 说明

页面里的音频频谱是前端模拟数据（不接麦克风），歌曲名与歌手为演示文案；所有产品参数（2 MB / 48 频段 / 6 种光谱 / 280 ms / 4 套配色 / 3 种布局）取自 [lumen-bar](https://github.com/kong-shou/lumen-bar) 的源码与更新日志。

## 许可

[MIT License](LICENSE) · Copyright (c) 2026 空守
