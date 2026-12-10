# Daily landing — design notes

## Direction

A quiet botanical diary, not a SaaS dashboard. The page should feel like paper,
moss and morning light: editorial type, generous space, one strong product
image, and a garden that behaves like a place rather than a feature card.

The visitor's job is simple: open the Telegram bot.

## Palette

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F3EEE1` | page ground |
| `--paper-2` | `#EBE4D3` | alternate band |
| `--surface` | `#FAF7EE` | light sections |
| `--surface-2` | `#EEE7D8` | quiet fills |
| `--ink` | `#18241C` | primary text |
| `--ink-soft` | `#5B695D` | secondary text |
| `--moss` | `#3F6B45` | accents, checks |
| `--moss-deep` | `#1F3526` | dark garden and final CTA |
| `--marigold` | `#C9973B` | coins, rules, small signals |
| `--cream` | `#FBF7EC` | text on moss |
| `--line` | `rgba(24,36,28,.14)` | rules |
| `--line-strong` | `rgba(24,36,28,.28)` | emphasis rules |

Green is the product's color, but it is used as a material: garden bands,
checks, small accents. Most of the page is paper and ink.

## Type

- **Fraunces** — display headings and the final call to action. Weight 500,
  tight tracking, large sizes.
- **Inter Tight** — body, navigation, controls, captions.
- **Geist Mono** — the Daily wordmark, small numeric labels and the step numbers.
  It is a brand material, not a default label face.

Body text is 16px on mobile and 15–16px in sections. Headings are fluid with
`clamp()` and never exceed a readable measure.

## Grid and layout

- Container: `1240px` max, centered, fluid gutters.
- Hero: two columns; copy left, a layered pair of phone screens right.
- Sections: alternating paper, surface and moss bands.
- Features: a 3×2 editorial grid separated by hairlines, not cards.
- Garden: dark moss band with a wide garden canvas.
- AI: phone left, copy right; prompt examples are small chips.
- Progress: copy left, phone right.
- Steps: three columns with large mono numbers.
- Final: centered moss band with the mark and one action.

## Components

- **Button**: one pill style, dark ink on cream, 46px tall.
- **Text link**: underline, small arrow, no decorative status dots.
- **Phone**: dark device frame, 42px outer radius, 33px screen radius.
- **Garden canvas**: wide rounded image, slight rotation on desktop only.
- **Prompt chip**: 999px radius, hairline border, no shadow.
- **Focus**: 2px moss outline with 3px offset, always visible.

## Motion

Only small opacity and transform changes, no layout animation. The page is
static by default and respects `prefers-reduced-motion`. No carousels, no
auto-playing video, no scroll hijacking.

## Responsive

- 1080px: desktop nav becomes a menu button.
- 820px: single-column sections; hero screens stack.
- 560px: full-width primary action, smaller type scale, stacked footer.

The hero headline, one sentence and the primary action stay visible at
1280×800 without scrolling.
