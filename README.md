# 拼豆图纸工具（BanG Dream! 十周年 78×78 等）

拼豆图纸生成器：在线网页版（PC / 手机浏览器通用）与 Windows 便携版 exe。网页版会自动识别 PC / 手机浏览器并切换布局，在微信里打开会引导到系统浏览器。

默认参数：78×78、MARD 色卡、45 色、CIEDE2000、中位数采样、pct 22、sat 1.10、con 1.00、邻域清噪。

## 直接使用

| 端 | 入口 | 说明 |
|---|---|---|
| 网页版（PC / 手机浏览器） | **[在线打开](https://strict-raven-d5gbgcwgh7bab8d3f-1303198634.tcloudbaseapp.com/)** | 无需下载，浏览器直接使用；自动识别 PC / 手机并切换界面 |
| Windows 10/11 x64（exe） | [pindou-tool_v1.1.1_win-x64.exe](https://github.com/siyerogue/pindou-tool/releases/latest/download/pindou-tool_v1.1.1_win-x64.exe) | 便携版，双击即用、免安装；约 71 MB |

全部版本见 [Releases](https://github.com/siyerogue/pindou-tool/releases/latest)。

> exe 未做代码签名，Windows 可能弹 SmartScreen，点「更多信息 → 仍要运行」。Android / iOS 安装版（PWA）暂缓。

## 手机浏览器怎么用

- **iPhone / iPad（Safari / Chrome）**：直接打开[在线地址](https://strict-raven-d5gbgcwgh7bab8d3f-1303198634.tcloudbaseapp.com/)即可，自动进入手机布局。
- **Android（Chrome / 系统浏览器）**：同样直接打开在线地址。
- **微信内打开**：微信不允许页面自动跳转，按页面引导点右上角 `···` → iPhone 选「在默认浏览器中打开」，Android 选「用其他应用打开」→ 选浏览器。微信内导出会被拦截并提示。
- **手机布局**：顶栏收成「导入图片 + 更多」，底部 4 个 tab（原图 / 图纸 / 参数 / 用料），色卡改为底部抽屉，导出收在「更多」里。也可以 URL 加 `?ui=mobile` / `?ui=pc` 手动强制切换。
- **离线备用**：仓库内 `web/拼豆工具.html` 是单文件源码，可存到电脑本地双击离线打开；iOS「文件」App 不执行 HTML 脚本，手机端请直接用在线地址。

## 功能

- **原图预处理**：去除背景（从四边向内连通泛洪、容差 4–80 可调、自动收 1px 抗锯齿边）、裁空白边（透明按 alpha / 不透明按边缘纯色）、还原原图。
- **板子规格**：14×14（5mm 小方板）、29×29（5mm 中方板）、50×50（大方板）、52×52（MARD 主力板）、57×57（Hama/Perler mini 大板）、78×78（MARD 中板）、104×104（MARD 大板），以及 36 / 64 / 72 / 100 / 116 / 156 与 8–300 自定义格数。
- **色卡**：MARD 282 色、COCO、漫漫、盼盼、咪小窝等（见工具内下拉）。
- **限色保真**：CIEDE2000 / CAM16-UCS / OKLab 色差，限制颜色数并做误差封顶、邻域清噪。
- **采样方式**：结构采样、中位数、平均、取中心点。
- **背景填充**：透明留空、纯白底、BanG Dream! 十二团主题色。
- **细节线保护**：可选保留原色或统一染成指定色，只换颜色不改形、不增加用豆。
- **裁切**：拖动原图上的裁切框，只框头部，框越紧脸越大。
- **导出**：成品 PNG（勾选「色号」时逐格带色号，28px/格）、用料 CSV、工程 JSON（可再次打开继续改）。
- **施工图打印（PDF）**：导出前可选「整块导出」或「分块导出（横×纵）」，按规格给推荐（≤36 格整块 1 页；更大的按每块 ≤26 格自动建议 2×2 / 3×3 / 4×4…），空白块省略，色号自动选黑白字。
- **可手工改格**：预览区点任意格子换色，改完再导出。
- **手机浏览器适配**：自动识别 PC / 手机（`?ui=mobile`、`?ui=pc` 可强制）；触控手柄放大、禁止拖动缩放、横竖屏不跑位、安全区适配；手机端参数页不再重复用料表，用料集中在独立 tab。
- **微信内置浏览器引导**：识别到微信时按 iPhone / Android 和本地文件 / 网页链接给出跳转步骤，导出与施工图在微信内会被拦截并提示。

## 目录结构

```
web/拼豆工具.html       单文件网页版源码（在线版同款）
electron/              Electron 打包源码（main.js / index.html / package.json / icon.ico）
dist/                  本地产物（已加入 .gitignore，正式下载走 Releases）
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
