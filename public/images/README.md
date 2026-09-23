# Images

Every image currently in this folder is a generated **placeholder** (SVG, with a "PLACEHOLDER" tag in the corner).

| Folder | Used for | Recommended |
| --- | --- | --- |
| `hero/` | Full-screen home hero | Landscape, 2400 × 1350 or larger. Carpet in an interior |
| `collections/` | Category cards | Portrait 4:5, about 1600 × 2000 |
| `types/` | Carpet Types page | Landscape 4:3, about 1800 × 1350 |
| `craft/` | Craft page, home editorial sections, detail gallery | Mixed; close-ups and process photography |
| `projects/` | Projects page | Landscape, about 1800 × 1240 |
| `products/` | Individual carpets (2+ images each) | Portrait 4:5, about 1600 × 2000 |
| `journal/` | Article images | Landscape, about 1800 × 1125 |

**To replace an image:** add the photograph (JPG, PNG or WebP) to the matching folder, then update its path in
`src/data/images.ts` (site imagery) or `src/data/products.ts` (carpets). Remove `placeholder: true` and rewrite the
`alt` text to describe the real photograph. Next.js resizes and serves AVIF/WebP automatically.

Do not colour-correct carpet photographs beyond neutral white balance.
When everything is replaced, delete the `.svg` files and `scripts/generate-placeholders.mjs`.
