# Design

The rules behind this site. They were written after studying the IBM and Mintlify notes in
[awesome-design-md](https://github.com/VoltAgent/awesome-design-md) and adapt a few of their ideas; the identity is my own.

## Idea

The opening screen shows one lab result as a hospital sends it and as FHIR stores it. The five colours that link the two
sides come from the pads of a urine test strip. Everything else stays quiet so that this is what people remember.

## Rules

- **Colour:** dark ink on white. The pale green wash is for the opening screen, code and image backgrounds. Pad colours mark
  a category or a message field and are never used for text. Links and focus rings are petrol.
- **Type:** Schibsted Grotesk for everything, bold and tight for headings. Spline Sans Mono only for code and messages.
- **Shape:** square corners, 1px hairlines, no shadows and no gradients.
- **Lists:** adjoining tiles or ruled rows. In a tile, links line up at the bottom.
- **Articles:** text lines of at most 42rem; code, tables and figures may use 48rem. On wide screens the sections are listed
  beside the text.
- **Access:** buttons are at least 48px high, focus is always visible, and colour is never the only signal.

Colours and sizes are defined in `src/styles/global.css`.
