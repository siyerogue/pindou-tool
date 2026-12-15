# 拼豆图纸工具（BanG Dream! 十周年 78×78 等）

浏览器单文件拼豆图纸生成器，也打包了 Windows 便携版 exe。默认参数：78×78、MARD 282 色、45 色、CIEDE2000、中位数采样、pct 22、sat 1.10、con 1.00、邻域清噪、按乐队背景色填充。

## 下载（两个版本分开下载）

| 版本 | 下载 | 说明 |
|---|---|---|
| Windows 便携版 exe | [拼豆图纸工具_v1.0.0_win-x64.exe](https://github.com/siyerogue/pindou-tool/releases/latest/download/%E6%8B%BC%E8%B1%86%E5%9B%BE%E7%BA%B8%E5%B7%A5%E5%85%B7_v1.0.0_win-x64.exe) | 双击即用，免安装、无需浏览器；约 71 MB，Win10/11 x64 |
| 网页版 HTML | [拼豆工具.html](https://github.com/siyerogue/pindou-tool/releases/latest/download/%E6%8B%BC%E8%B1%86%E5%B7%A5%E5%85%B7_v1.0.0_web.html) | 单文件 HTML（约 100 KB），下载后任意现代浏览器打开即可 |

全部版本见 [Releases](https://github.com/siyerogue/pindou-tool/releases/latest)。

> exe 版首次启动会解压到临时目录，稍等几秒出窗口；导出 PNG / CSV / 工程 JSON / 施工图打印与网页版功能一致。exe 未做代码签名，Windows 可能弹出 SmartScreen 提示，点「更多信息 → 仍要运行」即可。

## 功能

- **板子规格**：14×14（5mm 小方板）、29×29（5mm 中方板）、50×50（大方板）、52×52（MARD 主力板）、57×57（Hama/Perler mini 大板）、78×78（MARD 中板）、104×104（MARD 大板），以及 36 / 64 / 72 / 100 / 116 / 156 与 8–300 自定义格数。
- **色卡**：MARD 282 色、COCO、漫漫、盼盼、咪小窝、Perler / Hama / Artkal 等（见工具内下拉）。
- **限色保真**：CIEDE2000 / CAM16-UCS / OKLab 色差，限制颜色数并做误差封顶、邻域清噪。
- **采样方式**：结构采样、中位数、平均、取中心点。
- **背景填充**：透明留空、纯白底、BanG Dream! 十二团主题色。
- **裁切**：拖动原图上的裁切框，只框头部，框越紧脸越大。
- **导出**：成品 PNG（含网格）、用料 CSV、工程 JSON（可再次打开继续改）、施工图打印页（按 26×26 分块）。
- **可手工改格**：预览区点任意格子换色，改完再导出。

## 目录结构

```
web/拼豆工具.html      网页版单文件
electron/              Electron 打包源码（main.js / index.html / package.json / icon.ico）
dist/                  本地产物（exe + html，已加入 .gitignore，正式下载走 Releases）
```

## 从源码运行 / 重新打包

网页版：直接用浏览器打开 `web/拼豆工具.html`。

Electron 版（需要 Node.js 18+）：

```bash
cd electron
npm install
npm start        # 本地运行
npm run dist     # 打包 portable exe 到 release/
```

## 说明

- 工具生成的图纸基于公开的角色立绘做像素化，仅供个人拼豆自用；角色版权归 Bushiroad / Craft Egg 所有，请勿商用或二次售卖图纸。
- 配色以工具内色号为准，屏幕显示与实物豆子存在色差，建议先少量试色。
