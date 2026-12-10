# Daily landing — design notes

## Direction

A quiet botanical diary, not a SaaS dashboard. The page should feel like paper,
moss and morning light: editorial type, generous space, one strong product
illustration, and a garden that behaves like a place rather than a feature card.

The visitor's job is simple: open the Telegram bot. The page is localised into
the six languages available in the Mini App: English (default), Russian,
Chinese, French, German and Spanish.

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
- **Chinese fallbacks** — system CJK serif for display and CJK sans for body
  copy, so Chinese is readable without downloading a second font family. They
  sit after the Latin/Cyrillic fonts so Russian keeps Georgia/Times metrics
  instead of falling into a wide CJK face.

Body text is 16px on mobile and 15–16px in sections. Headings are fluid with
`clamp()` and never exceed a readable measure. French, German and Spanish hero
headlines use a slightly smaller scale and a wider measure than English; the
Chinese hero uses a larger line height.

## Grid and layout

- Container: `1240px` max, centered, fluid gutters.
- Header: static, no sticky behavior and no scroll progress. It scrolls away
  with the page. The language dropdown and the Telegram action sit on the right.
- Hero: one centered, full-width copy block. Two thin concentric orbits and a
  marigold dot sit behind it as decoration, with no illustration in front. The
  primary and ghost buttons share the same 46px height.
- Sections: alternating paper, surface and moss bands.
- Features: a 3×2 editorial grid separated by hairlines, not cards.
- Garden: dark moss band with an interactive isometric garden scene. The scene
  is a 12×12 tile diorama with trees, flowers, a pond, a path, a bench, a
  lantern, a birdbath and a cat.
- AI: phone left, copy right; prompt examples are small chips.
- Progress: copy left, phone right.
- Steps: three columns with large mono numbers.
- Final: centered moss band with the mark and one action.
- Footer: brand and links only. There is no privacy note in the footer.

## Components

- **Button**: one pill style, dark ink on cream, 46px tall.
- **Ghost button**: same 46px height, transparent fill, hairline border.
- **Hero rings**: two absolutely positioned concentric circles — a solid outer
  ring with a small marigold dot at the top and a dashed inner ring. They sit
  behind the centered hero copy and never carry content.
- **Language dropdown**: a pill button with a chevron opens a styled listbox
  panel with the six locale names, a check on the active language and a soft
  shadow. Arrow keys, Home/End, Enter, Escape and outside clicks work; the
  mobile menu opens the panel upward. It defaults to English, persists the
  choice and updates the page metadata.
- **Garden simulation**: SVG isometric projection with a turntable camera.
  Horizontal drag rotates; vertical drag changes the angle; wheel, −/+ buttons
  and keyboard zoom; the reset button returns to the opening view. It has a
  focus ring, visible hint and an `aria-describedby` keyboard description.
- **Phone**: dark device frame, 42px outer radius, 33px screen radius.
- **Prompt chip**: 999px radius, hairline border, no shadow.
- **Mobile menu**: full-screen paper sheet with brand row, visible Close pill,
  large serif links, language dropdown and primary action. Esc, Close and link
  clicks all close it; body scroll is locked and focus is trapped while open.
  The dropdown's Escape closes only the list panel first.
- **Focus**: 2px moss outline with 3px offset, always visible.

## Motion

Only small opacity and transform changes, no layout animation. The garden is
driven by direct manipulation; the butterflies have a small wing and float
loop. The mobile menu has a short entrance and staggered links. Everything is
disabled under `prefers-reduced-motion`. No carousels, no auto-playing video,
no scroll hijacking.

## Responsive

- 1080px: desktop nav becomes a menu button.
- 820px: single-column sections; the hero copy stays centered and full width.
- 560px: full-width primary and ghost actions, full-bleed square garden card,
  smaller type scale, compact language dropdown, stacked footer.

The hero headline, one sentence and the primary action stay visible at
1280×800 without scrolling.
