# Motion System

This boilerplate includes a small GSAP motion layer for static-export Next.js
projects. The intent is to make animation available without turning entire
pages into Client Components or forcing a specific visual style.

## Rules

- Keep pages and layouts as Server Components by default.
- Use the motion wrappers only around the section that needs browser animation.
- Put GSAP imports inside client-only motion modules.
- Animate with opacity and transform properties.
- Keep content visible without JavaScript.
- Skip nonessential animation when `prefers-reduced-motion: reduce` is active.
- Do not add a demo route to client projects unless the project needs one.

## Wrapper Components

Import wrappers from `@/components/motion`:

```tsx
import {
  HeroMotion,
  MediaMotion,
  PageIntroMotion,
  PanelGroupMotion,
  RowListMotion,
} from "@/components/motion";
```

Use wrappers for common section patterns:

| Component | Purpose |
| --- | --- |
| `HeroMotion` | First-view hero copy, lines, and actions |
| `PageIntroMotion` | Inner-page or section intro blocks |
| `PanelGroupMotion` | Card or panel groups |
| `RowListMotion` | Lists of rows, steps, or service items |
| `MediaMotion` | Image, video, or visual proof frames |

## Data Attributes

Wrappers look for these optional hooks inside their own subtree:

| Attribute | Purpose |
| --- | --- |
| `data-motion-eyebrow` | Small label before a heading |
| `data-motion-title-row` | One animated heading line or title fragment |
| `data-motion-body` | Supporting copy |
| `data-motion-actions` | CTA group |
| `data-motion-panel` | Card or panel inside `PanelGroupMotion` |
| `data-motion-row` | Row item inside `RowListMotion` |
| `data-motion-media` | Media frame inside `MediaMotion` |
| `data-motion-line` | Decorative line inside `HeroMotion` |

## Example

```tsx
import { PanelGroupMotion } from "@/components/motion";

export function Services() {
  return (
    <PanelGroupMotion className="grid gap-4 md:grid-cols-3">
      <article data-motion-panel>
        <h2>品牌首頁</h2>
        <p>讓訪客快速理解服務、氣氛與下一步行動。</p>
      </article>
      <article data-motion-panel>
        <h2>聯絡入口</h2>
        <p>集中電話、地圖、表單與社群連結。</p>
      </article>
      <article data-motion-panel>
        <h2>靜態部署</h2>
        <p>維持 `output: "export"`，方便部署到一般靜態主機。</p>
      </article>
    </PanelGroupMotion>
  );
}
```

The wrapper becomes the small Client Component boundary. The content inside can
still come from Server Components.
