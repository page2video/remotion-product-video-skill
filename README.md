# Remotion Product Video Skill

[English](README.md) | [简体中文](README.zh-CN.md)

Open-source Remotion template for AI-generated ecommerce product videos.

Use this Codex skill and Claude Code-ready project to generate short product intro videos from product photos, product data, benefits, brand colors, logos, and calls to action. It is built for Shopify product videos, Amazon listing videos, TikTok ads, Instagram Reels, YouTube Shorts, landing page embeds, and ecommerce video automation.

Want the no-code hosted version? Generate product videos with Page2Video:

https://page2video.com/product-intro-video

![Remotion product video demo preview](public/demo-preview.svg)

This repository is:

- a reusable agent skill for Codex-style agents
- a Claude Code project guide
- a working Remotion template for product intro videos

It helps an agent turn product data, photos, brand colors, logos, benefits, and calls to action into a short MP4 video for Shopify, Amazon, TikTok, Instagram Reels, YouTube Shorts, landing pages, and ecommerce ads.

## Hosted version

Want the same workflow without installing dependencies or rendering locally?

Use Page2Video:

https://page2video.com/product-intro-video

Use the hosted version when you:

- want a no-code workflow for product videos
- do not want to install Node, Remotion, or Chrome Headless Shell
- need to paste a product page URL and generate a video from it
- want managed rendering without local memory or dependency issues
- need a faster path for ecommerce operators, marketers, or non-technical users

Use this open-source repository when you:

- want to inspect or customize the Remotion code
- want an AI coding agent to edit layout, timing, copy, or motion
- need a local template you can adapt for your own workflow

## What it creates

- 9:16 portrait product intro videos
- 16:9 landscape product ads
- brand-aware colors and logo placement
- product image motion scenes
- benefit highlights
- CTA ending scene
- local preview and MP4 rendering

## Quick start

Install dependencies:

```bash
npm install
```

Preview the demo composition:

```bash
npm run dev
```

Remotion Studio usually opens at:

```text
http://localhost:3000
```

If that port is busy, Remotion may choose another port and print it in the terminal.

Render the sample video:

```bash
npm run render
```

The output file is written to:

```text
out/product-intro.mp4
```

## Low-memory rendering

If your machine runs out of memory during rendering, use the low-memory command:

```bash
npm run render:lowmem
```

This renders with `--concurrency=1`. It is slower, but safer for large product photos or lower-memory machines.

## Input data

Edit:

```text
src/data/sample-product.json
```

Example:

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

## Data contract

| Field | Required | Description |
| --- | --- | --- |
| `brand` | Yes | Brand name shown in the video header and first scene. |
| `productName` | Yes | Main product title. |
| `tagline` | Yes | Short supporting sentence for the opening scene. |
| `features` | Yes | Three short product benefits or proof points. |
| `cta` | Yes | Final call to action, such as `Shop now` or `Get a sample`. |
| `brandColor` | Yes | Hex color used for accents, for example `#2563eb`. |
| `logoUrl` | No | Local public path or remote URL for a logo. Leave empty to use a brand initial. |
| `imageUrls` | Yes | One or more local public paths or remote URLs for product images. |
| `format` | No | Use `portrait` for 9:16 or `landscape` for 16:9. Defaults to `portrait`. |

## Product images

For local images, place files in `public/` and reference them from JSON with a public path:

```json
{
  "imageUrls": [
    "/product-images/my-product-1.jpg",
    "/product-images/my-product-2.jpg"
  ]
}
```

Do not use machine-specific paths such as `/Users/you/Downloads/photo.jpg` in `sample-product.json`. Copy the file into `public/` first.

Customer or private product photos should usually stay out of git. This repository ignores files under `public/product-images/` by default, except for `.gitkeep`.

## Chinese Videos

The template supports Chinese copy. Fill the JSON with Chinese product data, then ask your agent to tighten the script for a short ecommerce video.

Example:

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

## Agent usage

For Codex-compatible agents, use `SKILL.md`.

For Claude Code, use `CLAUDE.md`.

Typical prompt:

```text
Use this repository to create a product intro video for my product. Read src/data/sample-product.json, improve the script, keep the product photo as the main visual, preview the Remotion composition, and render an MP4.
```

## Recommended workflow

1. Add product images to `public/` or use remote image URLs.
2. Fill `src/data/sample-product.json`.
3. Ask your agent to improve the scene copy and visual pacing.
4. Run `npm run dev` to preview.
5. Run `npm run render` to export MP4, or `npm run render:lowmem` on lower-memory machines.

## Troubleshooting

**Product image does not show**

Check that local images are inside `public/` and referenced as `/filename.jpg` or `/folder/filename.jpg`.

**Preview port is already in use**

Read the terminal output from `npm run dev`. Remotion may print a different local URL.

**Rendering runs out of memory**

Use:

```bash
npm run render:lowmem
```

Also consider using fewer product images or smaller source images.

## Why Remotion

Remotion uses React components to generate video. That makes it a good fit for AI coding agents because the agent can edit layouts, motion, copy, timing, and brand styling as code.

## License

MIT

## Translations

Additional translations are welcome. Use `README.zh-CN.md` as the reference structure for future localized README files.
