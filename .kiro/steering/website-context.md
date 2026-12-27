---
inclusion: always
---

# SenangPlanners website context

## What this site is

SenangPlanners is a Malaysian wedding and event-planning business website. It presents event-planning services, real event work, customer feedback, availability, packages, and booking/contact paths. The site is bilingual: Bahasa Malaysia (default) and English.

## Stack and project structure

- Next.js 15 App Router, React 19, TypeScript.
- Static export is used for GitHub Pages. Production is served under `/spweb/`; local development runs at `/`.
- Run locally with `npm run dev`. Validate with `npm run lint` and `npm run build`.
- `app/page.tsx` composes the homepage. Route pages live under `app/`.
- Reusable UI is in `components/`; content is mostly in `data/*.ts`.
- `app/stitch.css` is the main design stylesheet. Follow its existing class-based patterns instead of introducing a new styling system.
- Use `publicAssetPath()` from `lib/public-asset.ts` for local public assets so GitHub Pages' base path is respected.

## Important page and component relationships

- Homepage `/`: `SiteHeader`, `Hero`/availability calendar, `WaysSection`, `WeddingPackagePreview`, `GalleryPreview`, `ClosingSection`, and `Footer`, in that order.
- Homepage portfolio preview: `components/gallery-preview.tsx`. Its heading and “Lihat Semua”/“View All” link are on the left; the video carousel is on the right at desktop widths. The link must navigate to the existing `/gallery/` route.
- Real portfolio gallery `/gallery/`: `app/gallery/page.tsx` renders `components/gallery-section.tsx`. This is the original framed event-photo gallery, not a video carousel. It uses grouped event records from `data/gallery.ts` (`galleryEvents`), original event image aspect ratios, captions, service scope, photo counts, and links to source Instagram posts. Preserve this existing page design unless the user explicitly asks to change it.
- The homepage feedback CTA is `components/closing-section.tsx`: CTA wording/button on the left and feedback `VideoCarousel` on the right.
- `components/video-carousel.tsx` is shared by the homepage portfolio preview and feedback CTA. It has a center autoplaying/muted video, side previews, previous/next arrows, and selectable progress dots. Do not add it to `/gallery/` unless explicitly requested.

## Existing visual language

- Warm editorial wedding/event style; avoid generic redesigns.
- Core colors in `app/stitch.css`: ink `#0b0b0b`, gold `#f4c430`, cream `#fff9e8`, muted brown `#55504a`.
- Existing buttons use bold ink borders/shadows or solid ink with white text. The carousel controls are dark, high-contrast circles with a white progress pill.
- The event-photo gallery uses the existing `.fr` framed-photo treatment and natural image proportions. Do not replace it with generic uniform cards or video panels.
- Do not add navy backgrounds or replace the existing cream/gold palette without a direct request.

## Non-negotiable editing guardrails

1. Read the target page/component and inspect the actual route before editing. Treat homepage preview, `/gallery/`, and CTA as separate surfaces even when they share components/styles.
2. Make only the requested change. Do not create a new route/page, replace another page's content, or redesign existing user-authored sections as a shortcut.
3. If asked to change the homepage preview, edit `GalleryPreview` and its targeted styles; do not alter `GallerySection` or `/gallery/`.
4. Preserve existing titles, copy, asset choices, responsive behavior, and BM/EN support unless specifically asked to change them.
5. Before claiming a navigation fix, click the actual link and verify the resulting route and content. “Lihat Semua” should open `/gallery/`, which shows the event-photo gallery—not the homepage video or a video-only page.
6. Visually inspect desktop and mobile layouts. In particular, keep the carousel controls clearly separated from the video and ensure the left-side copy/button and right-side carousel do not collide.
7. Leave untracked media and user files untouched. Do not stage, delete, or replace them unless the user explicitly asks.
8. Be candid about what was checked; a successful build or HTTP 200 does not prove a visual change is correct.
