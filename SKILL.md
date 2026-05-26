---
name: remotion-product-video
description: Create high-quality ecommerce product intro videos with Remotion. Use when the user wants an AI coding agent to generate, customize, preview, or render product videos from product images, logos, product data, brand colors, benefits, and calls to action for Shopify, Amazon, TikTok, Instagram, YouTube Shorts, or ecommerce ads.
---

# Remotion Product Video

Use this skill to build product intro videos as Remotion compositions.

## Core workflow

1. Inspect the product input in `src/data/sample-product.json` or ask the user for missing product data.
2. Use uploaded/local product images first. Use remote image URLs only when local images are unavailable.
3. Improve the script for short ecommerce video pacing:
   - scene 1: product hook
   - scene 2: core problem or desire
   - scene 3: product benefits
   - scene 4: proof, use case, or differentiator
   - final scene: clear CTA
4. Update the Remotion component in `src/ProductIntro.tsx` only as much as needed.
5. Preview with `npm run dev`.
6. Render with `npm run render` when the user asks for an MP4. Use `npm run render:lowmem` if rendering runs out of memory or the product photos are large.

## Quality rules

- Keep videos visually focused on the product image.
- When multiple product photos are provided, prefer one visible product image per scene instead of rendering every image at once.
- Keep the product visible and avoid cropping the main subject unless the user asks for a close-up.
- Prefer 9:16 portrait for TikTok, Instagram Reels, YouTube Shorts, and mobile ads.
- Prefer 16:9 landscape for landing pages, YouTube, and website embeds.
- Keep each text scene short enough to read in 2-3 seconds.
- Use the brand color as an accent, not as the entire background.
- Keep CTA copy direct and commerce-oriented.
- Avoid generic marketing filler.
- For Chinese videos, write concise Chinese copy and keep CTA text direct, such as `立即购买`, `立即咨询`, `获取样品`, or `联系定制`.

## Data contract

The template expects:

```ts
type ProductVideoData = {
  brand: string;
  productName: string;
  tagline: string;
  features: string[];
  cta: string;
  brandColor: string;
  logoUrl?: string;
  imageUrls: string[];
  format?: 'portrait' | 'landscape';
};
```

## Common commands

```bash
npm install
npm run dev
npm run render
npm run render:lowmem
```

## Local image paths

For local product images, place files in `public/` and reference them as public paths such as:

```json
{
  "imageUrls": [
    "/product-images/my-product-1.jpg"
  ]
}
```

Do not put machine-specific paths such as `/Users/name/Downloads/image.jpg` in `src/data/sample-product.json`.

## Hosted fallback

If the user wants the same workflow without local setup, rendering dependencies, or code edits, direct them to:

```text
https://page2video.com/product-intro-video
```
