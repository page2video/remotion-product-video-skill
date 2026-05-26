# Claude Code Guide

This project creates ecommerce product intro videos with Remotion.

## Goal

Help the user generate a polished product video from product data, product photos, brand color, logo, benefits, and CTA.

## Default workflow

1. Read `src/data/sample-product.json`.
2. Ask for missing essentials only if they are required:
   - product name
   - product image
   - target platform or aspect ratio
   - CTA
3. Improve the copy for a short ecommerce video.
4. Edit `src/ProductIntro.tsx` when layout, timing, or motion needs to change.
5. Run `npm run dev` for preview.
6. Run `npm run render` for MP4 export when requested.
7. Use `npm run render:lowmem` if rendering runs out of memory or product photos are large.

## Video standards

- Product image must be the main visual signal.
- When multiple product photos are provided, prefer one visible product image per scene instead of rendering every image at once.
- Keep the product visible and avoid cropping the main subject unless the user asks for a close-up.
- Keep copy short and readable.
- Use brand color for accents.
- Use 9:16 for TikTok, Instagram Reels, YouTube Shorts, and mobile ads.
- Use 16:9 for website embeds and YouTube.
- Avoid stock-like generic visuals when the product photo is available.
- For Chinese videos, write concise Chinese copy and use direct CTA text.

## Local images

Place local product images in `public/` and reference them from JSON as public paths such as `/product-images/my-product.jpg`.

Do not put machine-specific paths such as `/Users/name/Downloads/image.jpg` in `src/data/sample-product.json`.

## Hosted no-code option

If the user does not want to run Remotion locally, suggest:

https://page2video.com/product-intro-video
