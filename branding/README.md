# Gawa Developments — Logo Assets

Transparent-background versions of the actual Gawa Developments logo, extracted from
`reference.jpeg`. Not a redesign: the artwork is the original, with the paper
background removed.

![preview](preview.png)

## Colours

Measured from the artwork, not eyeballed:

| Token | Hex |
|---|---|
| Bronze gold (mark) | `#a37c48` |
| Charcoal (wordmark) | `#3f3f3d` |

The PNGs keep the original metallic gradient. The SVGs are flat single-colour.

## Files

### `svg/` — vector, scales to any size

| File | Contents |
|---|---|
| `gawa-mark.svg` | Icon only, bronze gold |
| `gawa-mark-currentcolor.svg` | Icon only, `fill="currentColor"` — inherits CSS colour |
| `gawa-mark-white.svg` | Icon only, white, for dark grounds |
| `gawa-wordmark.svg` | "GAWA DEVELOPMENTS" type only |
| `gawa-logo.svg` | Full lockup, two-colour |
| `gawa-logo-white.svg` | Full lockup, all white |

Every path carries `fill-rule="evenodd"`. Don't strip it — the counters in **D**, **O**,
**P** and both **A**s fill in solid without it.

### `png/` — transparent, metallic gradient preserved

`mark-{16,32,48,64,96,128,192,256,512}.png` (square, centred), `apple-touch-icon.png`
(180), `mark-native.png` (687×700, the extraction at source resolution),
`logo-{512,1024}.png`, `wordmark-1024.png`.

Source artwork is 687×700, so **512 is the largest honest raster**. Above that, render
from the SVG.

### Root

`favicon.ico` (16/32/48) and `favicon.svg`.

## How this was extracted

1. **Alpha from a luminance ramp.** In the source, all ink sits at L≤170 and all paper at
   L≥232, with nothing between except antialiased edges — so coverage is a straight ramp
   across that gap (190→226). An earlier local-minimum approach was wrong: it read the
   metallic gradient as transparency, making light-gold areas semi-opaque.
2. **Colour un-premultiplied** against a per-block estimate of the paper colour, so edge
   pixels carry true ink colour instead of a wash of the cream background.
3. **Foil blemishes removed.** The mockup has flecks and a specular highlight in the foil.
   Colour is rebuilt from a blurred field of confident-ink pixels, with outliers rejected
   against a wide reference so a local blemish can't drag its own correction dark.
4. **Traced with potrace** at threshold 128. Verified by rendering the vector back and
   comparing against the extracted raster: **0.98% mismatch on the mark, 0.82% on the
   lockup** — sub-pixel edge difference only.

## Known limitation

At **16px the mark is not legible** — the interior Baybayin glyphs and the fine tapering
strokes collapse. That is inherent to the artwork, not the extraction. If you want a
readable favicon at tab size, it needs a simplified small-size variant of the mark, which
is a design decision for whoever owns the brand.

## Pastel variants

`pastel/{sage,blush,periwinkle}/` — the same traced geometry, recoloured. Two fills each:

| Colourway | `ink` (light grounds) | on white | `soft` (dark grounds) | on ink |
|---|---|---|---|---|
| Sage | `#36a576` | 3.09:1 | `#a8d5c2` | 9.14:1 |
| Blush | `#de7381` | 3.05:1 | `#f2bfc6` | 9.20:1 |
| Periwinkle | `#7b86e0` | 3.32:1 | `#b9bee8` | 8.17:1 |

![pastel preview](pastel/preview.png)

A true pastel is too light to sit on white — it fails the 3:1 non-text contrast minimum.
So each colourway ships both: `-soft` is the actual pastel, for dark backgrounds; the
default is that same hue deepened until it clears 3:1 on white. Deepening is done in HSL
(hue held, saturation lifted, lightness dropped) rather than by scaling RGB toward black,
which desaturates a pastel into grey.

Each colourway has mark + lockup SVGs in both fills, `png/mark-{16…512}.png`,
`apple-touch-icon.png`, and `favicon.ico`. The lockup keeps charcoal type on light
grounds and goes all-white on dark. The 16px limitation above applies to these too.

## Using it in the site

`branding/` is a source folder — nothing here is served yet. To wire it up:

```bash
cp branding/favicon.ico              app/favicon.ico
cp branding/svg/gawa-mark.svg        app/icon.svg
cp branding/png/apple-touch-icon.png app/apple-icon.png
```

Next generates the `<link rel="icon">` tags from those filenames. `app/favicon.ico`
already exists and would be overwritten.

For inline use, prefer `gawa-mark-currentcolor.svg` so the mark follows text colour.
