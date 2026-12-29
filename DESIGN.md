# Design rules

Taste rules for this app, each from a correction by the owner. When two rules disagree, the newer one wins.

## Spacing & layout

- **Header, footer and page alignment is set only in `src/lib/layout`, never in a page.**
  Why: every page shares them, so a fix in one page leaves the others misaligned.
  <!-- 2026-09-17: "i belive the footer center alignment issue happend in other page as well" -->

## Interaction

- **Dropdowns always use Chakra's `Select`, never `NativeSelect` or a plain `<select>`.** `biome.json` blocks `NativeSelect`.
  Why: the browser draws a native list itself, so it ignores the app's theme.
  <!-- 2026-09-17: "can we use chakra-ui v3 https://chakra-ui.com/docs/components/select instead of nativeselect" -->
