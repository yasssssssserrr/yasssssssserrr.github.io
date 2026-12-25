# Design

The rules behind this site. The layout follows the publication pages of
[Google Research](https://research.google/pubs/), measured in the browser and rebuilt with my own code. Google's logo,
artwork and text are not used, and the site is not connected to Google.

## Rules

- **Layout:** at most 1296px wide. Each section has its heading in a 276px column and its content beside it, 64px apart. Below
  960px the heading moves above the content.
- **Type:** Google Sans Flex (SIL Open Font License, served from this site). Headings are 42px, or 28px on phones and inside
  articles, in weight 450. Spline Sans Mono only for code and messages.
- **Colour:** near-black on white with one pale panel colour.
- **Shape:** pill buttons, cards with a 1px outline and 16px corners, no shadows. An arrow means the whole card opens a page.
- **Signature:** the home page shows one lab result as a hospital sends it and as FHIR stores it. The five colours that link the
  two sides come from the pads of a urine test strip, which is also the picture in the panels. They are never used for text.
- **Articles:** text lines of at most 44rem; code, tables and figures may use the full column.
- **Access:** buttons are at least 48px high, focus is always visible, and colour is never the only signal.

Colours and sizes are defined in `src/styles/global.css`.
