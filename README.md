# Chariff Brand Guidelines 2026

The Chariff Realty Group house look, measured from the work itself: 30 flyer PDFs
(Shared Flyers set plus 2320 NE 2nd Ave, 3050 Biscayne, 278 NW 37th St,
560 Lincoln Rd, 228 89th St, Little River). Where pieces disagreed, the newest
work governs.

Static site, no build step. Open `index.html` or publish the folder as is
(GitHub Pages: Settings, Pages, deploy from branch, root).

## Structure

- `index.html`, the guide: Home, Logo, Color, Typography, Spacing,
  Sizes & Formats, Image Style, Voice, Applications, Components, Accessibility
- `styles.css`, site system (TOC rail, scrollspy states, editorial layout)
- `components/ds-components.css`, the Chariff marketing components at
  production values (transaction tags, footer, stat cards, spec rows, pills)
- `guide.js`, scrollspy, copy to clipboard, mobile menu, reveal on scroll
- `fonts/`, Avenir in WOFF2 (Light, Book, Medium, Heavy, Black)
- `assets/logos/`, lockups (landscape and stacked, on white and reversed on
  black), mark, favicon
- `assets/applications/`, real pieces rendered at 150 dpi (2320, 3050, 278
  flyers, 2700-2742 Biscayne OM example, 3050 blast, Another Done Deal post
  and story)

Source of truth for every value: `../specs.json`. The parked PDF guide is
`../Chariff Style Guide 2026.pdf`.
