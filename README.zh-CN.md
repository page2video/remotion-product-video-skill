# Remotion 产品视频 Skill

[English](README.md) | [简体中文](README.zh-CN.md)

用于生成 AI 电商产品视频的开源 Remotion 模板。

这个 Codex skill 和 Claude Code 兼容项目，可以根据产品图片、产品数据、卖点、品牌颜色、logo 和 CTA 生成短产品介绍视频。适用于 Shopify 产品视频、Amazon 商品视频、TikTok 广告、Instagram Reels、YouTube Shorts、落地页嵌入视频和电商视频自动化。

想直接使用免代码托管版本？用 Page2Video 生成产品视频：

https://page2video.com/product-intro-video

![Remotion product video demo preview](public/demo-preview.svg)

这个仓库同时是：

- 面向 Codex 类 Agent 的可复用 skill
- Claude Code 项目指南
- 一个可运行的 Remotion 产品视频模板项目

它可以帮助 Agent 把产品数据、产品图片、品牌颜色、logo、卖点和 CTA 转成短 MP4 视频，适用于 Shopify、Amazon、TikTok、Instagram Reels、YouTube Shorts、落地页和电商广告。

## 托管版本

如果你不想安装依赖，也不想在本地渲染，可以使用 Page2Video：

https://page2video.com/product-intro-video

适合使用托管版本的情况：

- 你想要免代码的产品视频生成流程
- 你不想安装 Node、Remotion 或 Chrome Headless Shell
- 你希望粘贴产品页 URL 后直接生成视频
- 你不想处理本地内存、依赖或渲染问题
- 你是电商运营、市场人员，或需要更快的非技术流程

适合使用这个开源仓库的情况：

- 你想查看或自定义 Remotion 代码
- 你想让 AI 编程 Agent 调整布局、节奏、文案或动效
- 你需要一个可以集成到自己工作流里的本地模板

## 可以生成什么

- 9:16 竖版产品介绍视频
- 16:9 横版产品广告
- 品牌色和 logo 展示
- 产品图片动态场景
- 卖点高亮场景
- CTA 结尾场景
- 本地预览和 MP4 导出

## 快速开始

安装依赖：

```bash
npm install
```

预览 demo composition：

```bash
npm run dev
```

Remotion Studio 通常会打开：

```text
http://localhost:3000
```

如果端口被占用，Remotion 可能会选择其他端口，并在终端里输出新的地址。

导出示例视频：

```bash
npm run render
```

输出文件位置：

```text
out/product-intro.mp4
```

## 低内存渲染

如果渲染时系统内存不足，使用低内存命令：

```bash
npm run render:lowmem
```

这个命令会使用 `--concurrency=1`。渲染会慢一些，但对大图或低内存机器更稳定。

## 输入数据

编辑：

```text
src/data/sample-product.json
```

示例：

```json
{
  "brand": "Northline",
  "productName": "TrailFlex Everyday Backpack",
  "tagline": "Built for commutes, flights, and weekend trails.",
  "features": [
    "Weather-resistant recycled shell",
    "Dedicated 16-inch laptop compartment",
    "Quick-access travel pockets"
  ],
  "cta": "Shop the launch offer",
  "brandColor": "#2563eb",
  "logoUrl": "",
  "imageUrls": [
    "/demo-product.svg"
  ],
  "format": "portrait"
}
```

## 数据结构

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `brand` | 是 | 视频顶部和第一幕展示的品牌名。 |
| `productName` | 是 | 产品主标题。 |
| `tagline` | 是 | 开场场景的简短辅助文案。 |
| `features` | 是 | 三条简短产品卖点或证明点。 |
| `cta` | 是 | 最后一幕 CTA，例如 `Shop now`、`Get a sample` 或 `立即购买`。 |
| `brandColor` | 是 | 用于强调色的十六进制颜色，例如 `#2563eb`。 |
| `logoUrl` | 否 | logo 的本地 public 路径或远程 URL。留空时使用品牌首字母。 |
| `imageUrls` | 是 | 一个或多个产品图片路径，可以是本地 public 路径或远程 URL。 |
| `format` | 否 | `portrait` 为 9:16，`landscape` 为 16:9。默认是 `portrait`。 |

## 产品图片

本地图片需要放在 `public/` 目录里，并在 JSON 中使用 public 路径：

```json
{
  "imageUrls": [
    "/product-images/my-product-1.jpg",
    "/product-images/my-product-2.jpg"
  ]
}
```

不要在 `sample-product.json` 中使用类似 `/Users/you/Downloads/photo.jpg` 的机器本地路径。请先把图片复制到 `public/`。

客户或私有产品图片通常不应该提交到 git。这个仓库默认忽略 `public/product-images/` 下的文件，只保留 `.gitkeep`。

## 中文视频

模板支持中文文案。把 JSON 改成中文产品资料后，可以让 Agent 压缩文案，使其更适合短电商视频。

示例：

```json
{
  "brand": "示例品牌",
  "productName": "便携式冷萃咖啡杯",
  "tagline": "随身冲泡，口感稳定，通勤和旅行都方便。",
  "features": [
    "密封杯盖，放进包里不易漏",
    "细密滤网，减少咖啡渣残留",
    "轻量杯身，日常携带更省心"
  ],
  "cta": "立即购买",
  "brandColor": "#2563eb",
  "logoUrl": "",
  "imageUrls": [
    "/product-images/your-product.jpg"
  ],
  "format": "portrait"
}
```

## Agent 使用方式

Codex 兼容 Agent 使用 `SKILL.md`。

Claude Code 使用 `CLAUDE.md`。

典型 prompt：

```text
Use this repository to create a product intro video for my product. Read src/data/sample-product.json, improve the script, keep the product photo as the main visual, preview the Remotion composition, and render an MP4.
```

中文 prompt 示例：

```text
用这个仓库为我的产品生成一个 9:16 中文电商短视频。读取 src/data/sample-product.json，优化中文场景文案，保持产品图是主视觉，预览 Remotion composition，并导出 MP4。
```

## 推荐工作流

1. 把产品图片放到 `public/`，或者使用远程图片 URL。
2. 填写 `src/data/sample-product.json`。
3. 让 Agent 优化场景文案和视觉节奏。
4. 运行 `npm run dev` 预览。
5. 运行 `npm run render` 导出 MP4；低内存机器使用 `npm run render:lowmem`。

## 常见问题

**产品图片不显示**

确认本地图片在 `public/` 目录内，并且路径写成 `/filename.jpg` 或 `/folder/filename.jpg`。

**预览端口被占用**

查看 `npm run dev` 的终端输出。Remotion 可能会打印另一个本地 URL。

**渲染时内存不足**

使用：

```bash
npm run render:lowmem
```

也可以减少产品图片数量，或使用更小尺寸的源图片。

## 为什么使用 Remotion

Remotion 使用 React 组件生成视频。它适合 AI 编程 Agent，因为 Agent 可以直接通过代码调整布局、动效、文案、时长和品牌样式。

## 许可证

MIT

## 翻译

欢迎贡献其他语言版本。后续可以基于 `README.zh-CN.md` 的结构新增本地化 README。
