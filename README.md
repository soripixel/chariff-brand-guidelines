# Chariff Brand Guidelines (site-v2)

This site is a **reskin of the Jemm brand guidelines codebase** (Erik's own
jemm-brand-guidelines site), copied file for file. The HTML structure, CSS
layout, JS interactions, and responsive behavior are unchanged from Jemm.
Only tokens, logos, fonts, and content were swapped to the Chariff system.
All measured values come from `specs.json` (the 30-flyer measurement study,
also the source for the Chariff Style Guide 2026 PDF).

## Token mapping (Jemm to Chariff)

| Jemm token | Jemm value | Chariff value | Notes |
|---|---|---|---|
| Emerald / primary | #059161 | #059B50 | Chariff Green |
| Neon emerald | #00D58C | #059B50 | Chariff has no neon; same green |
| Deep green | #002928 | #000000 | Dark sections become black |
| Steel / ink / charcoal family | #283239, #121212, #202020 + variants | #000000 | All dark neutrals become black |
| Coconut | #F7F5F2 | #F7F8F9 | Panel Gray; also the off-white plate color |
| Coconut shadow tint | #F3F1ED | #F2F2F2 | Card Gray Portrait |
| Border gray | #E8E6E1 | #F1F3F4 | Card Gray |
| Secondary text grays | #4A5559, #6B7579, #737373, #A3A3A3 | #6E6E6E | Mid Gray |
| Success tint | #EAF6F1 | #E9F5EE | Pale Green Tint |
| Emerald hover | #047A4F | #047F42 | Derived darker green (hover/accent only) |
| Emerald deep hover | #036B45 | #036B37 | Derived |
| Neon tint accent | #33E0A5 | #82CDA8 | Derived tint |
| Info blue family | #3B6FA8, #2D6A9F, etc. | #215E9E | Link Blue (legal link color) |
| Violet family | #7B68A8, etc. | Link Blue family | No Chariff violet; folded into Link Blue |
| Warning / error families | amber / red | Neutral system (Panel, Card Gray, Mid Gray, Black) | **No Chariff equivalent.** Mapped to neutrals rather than inventing colors. Flagged, not hidden. |

Fonts: Inter (Google Fonts) replaced with self-hosted Avenir WOFF2 in
`fonts/`. Weights: 400 Book, 500 Medium, 600 Heavy, 700/800/900 Black,
300 Light.

## Where Jemm's two greens became one

Jemm pairs a darker emerald (#059161) with a brighter neon (#00D58C).
Chariff has a single green, so four spots where Jemm set one green on the
other needed a decision, resolved inside the Chariff palette:

- Logo hero band (green field): the accent word uses the derived darker
  green #047F42, tonal on #059B50, mirroring Jemm's darker-on-brighter.
- Emerald-zone headline accent, voice card tags, and section icons: white,
  the zone's own text color.
- Neon-zone section icons: #047F42.
- Dark-surface logo slots (home hero card, office signage, footer mock)
  use the reversed (white wordmark) lockup, the Chariff equivalent of
  Jemm's emerald artwork on dark.

## No Chariff equivalent (dropped, not redesigned)

- **Pantone zone** (Color): dropped. Chariff has no Pantone spec.
- **Merch studio + sticker cards** (Applications): dropped. No Chariff merch.
- **Hardware card** (Applications): dropped. Replaced in the same grid by
  real Chariff pieces: 2320 flyer cover, 2700 OM cover, photo page,
  Another Done Deal post/story (278), 278 interior.
- **Warning/error colors**: see token table above.

Chariff-specific additions, slotted into existing Jemm components:
Transaction tags (black FOR SALE 198x53, green FOR LEASE 195x53), Footer
standard, and Stat cards & spec rows under Components; Sizes & Formats
under Spacing (landscape 792x612, portrait 600x800, OM, blast 600 px,
IG post 1440x1800, story 1440x2560).

## Presentation rule

White artwork (flyer pages, examples) always sits on the off-white Panel
Gray #F7F8F9, never on white, so page edges stay visible. The Jemm
skeleton already frames examples on tinted surfaces; those tints map to
#F7F8F9.

## Navigation

Unchanged from the Jemm skeleton, which already matches the required
pattern: desktop left side menu with icon + label per section; mobile
fixed bottom nav bar (Home, Voice, Logo, Type) plus a More action that
opens the full table of contents overlay.

## Known brand-driven difference

The home Logo bento card shows the Chariff mark on a Chariff Green field.
The mark's green squares blend into the field and its one black square
(bottom right, per brand rule) stays visible. That is the real mark on
the real green; Jemm's outline diamond reads differently because it is a
line mark.
