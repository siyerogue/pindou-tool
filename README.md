# 拼豆图纸工具（BanG Dream! 十周年 78×78 等）

拼豆图纸生成器：浏览器单文件 HTML、Windows 便携版 exe，以及 Android / iOS 通用的 PWA。默认参数：78×78、MARD 色卡、45 色、CIEDE2000、中位数采样、pct 22、sat 1.10、con 1.00、邻域清噪。

## 下载（按设备选一个）

| 平台 | 下载 / 入口 | 说明 |
|---|---|---|
| Windows 10/11 x64（exe） | [pindou-tool_v1.1.0_win-x64.exe](https://github.com/siyerogue/pindou-tool/releases/latest/download/pindou-tool_v1.1.0_win-x64.exe) | 便携版，双击即用、免安装；约 71 MB |
| 网页版（桌面浏览器） | [pindou-tool_v1.1.0_web.html](https://github.com/siyerogue/pindou-tool/releases/latest/download/pindou-tool_v1.1.0_web.html) | 单文件 HTML，约 117 KB，离线可用（不含 PWA 安装） |
| Android（PWA） | [打开 PWA 站点](https://siyerogue.github.io/pindou-tool/pwa/) ・ [pindou-tool_v1.1.0_pwa.zip](https://github.com/siyerogue/pindou-tool/releases/latest/download/pindou-tool_v1.1.0_pwa.zip) | Chrome 打开站点 → 顶部「安装应用」；zip 为自托管部署包 |
| iOS / iPadOS（PWA） | [打开 PWA 站点](https://siyerogue.github.io/pindou-tool/pwa/) ・ [同一份 pwa.zip](https://github.com/siyerogue/pindou-tool/releases/latest/download/pindou-tool_v1.1.0_pwa.zip) | Safari 打开 → 分享 → 添加到主屏幕 |

全部版本见 [Releases](https://github.com/siyerogue/pindou-tool/releases/latest)。

> Android 与 iOS 共用同一份 PWA（装法不同），不需要两个包。exe 未做代码签名，Windows 可能弹 SmartScreen，点「更多信息 → 仍要运行」。PWA 安装与离线需要 HTTPS（GitHub Pages 已满足）。

## 功能

- **原图预处理**：去除背景（从四边向内连通泛洪、容差 4–80 可调、自动收 1px 抗锯齿边）、裁空白边（透明按 alpha / 不透明按边缘纯色）、还原原图。
- **板子规格**：14×14（5mm 小方板）、29×29（5mm 中方板）、50×50（大方板）、52×52（MARD 主力板）、57×57（Hama/Perler mini 大板）、78×78（MARD 中板）、104×104（MARD 大板），以及 36 / 64 / 72 / 100 / 116 / 156 与 8–300 自定义格数。
- **色卡**：MARD 282 色、COCO、漫漫、盼盼、咪小窝等（见工具内下拉）。
- **限色保真**：CIEDE2000 / CAM16-UCS / OKLab 色差，限制颜色数并做误差封顶、邻域清噪。
- **采样方式**：结构采样、中位数、平均、取中心点。
- **背景填充**：透明留空、纯白底、BanG Dream! 十二团主题色。
- **裁切**：拖动原图上的裁切框，只框头部，框越紧脸越大。
- **导出**：成品 PNG（含网格）、用料 CSV、工程 JSON（可再次打开继续改）、施工图打印页（按 26×26 分块）。
- **可手工改格**：预览区点任意格子换色，改完再导出。
- **移动端 PWA**：可安装到桌面（Android WebAPK / iOS 添加到主屏幕）、Service Worker 离线缓存、触控手柄加大、禁止拖动缩放、安全区适配。

## 目录结构

```
pwa/                   可部署的 PWA 站点（index.html + manifest.webmanifest + sw.js + icons/）
web/拼豆工具.html       单文件网页版
electron/              Electron 打包源码（main.js / index.html / package.json / icon.ico）
dist/                  本地产物（已加入 .gitignore，正式下载走 Releases）
```

GitHub Pages 部署方式：仓库 Settings → Pages → Source 选 `main` 分支根目录，站点地址即 `https://siyerogue.github.io/pindou-tool/pwa/`。

## 从源码运行 / 重新打包

网页版：直接用浏览器打开 `web/拼豆工具.html`。

Electron 版（需要 Node.js 18+）：

```bash
cd electron
npm install
npm start        # 本地运行
npm run dist     # 打包 portable exe 到 release/
```

PWA：把 `pwa/` 整个目录放到任意 HTTPS 静态站点根目录即可，无需构建。

## 说明

- 工具生成的图纸基于公开的角色立绘做像素化，仅供个人拼豆自用；角色版权归 Bushiroad / Craft Egg 所有，请勿商用或二次售卖图纸。
- 配色以工具内色号为准，屏幕显示与实物豆子存在色差，建议先少量试色。
