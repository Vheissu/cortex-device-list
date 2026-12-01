---
name: Quad Cortex Device List
description: A ruled tube chart that maps every Quad Cortex device to the real gear it models.
colors:
  manila: "#efd98a"
  manila-deep: "#e4c867"
  chart: "#fbf7e9"
  field: "#fffdf5"
  ink: "#1a1712"
  ink-soft: "#4f4636"
  rule: "#1a1712"
  stamp: "#b3261e"
  on-stamp: "#fbf7e9"
  row-hover: "#f6edc9"
  focus: "#1a1712"
  manila-dark: "#2c2719"
  manila-deep-dark: "#3a331f"
  chart-dark: "#15130e"
  field-dark: "#1d1a13"
  ink-dark: "#f1e6c2"
  ink-soft-dark: "#c2b58e"
  rule-dark: "#8d7f58"
  stamp-dark: "#ef7b6c"
  on-stamp-dark: "#15130e"
  row-hover-dark: "#221e15"
  focus-dark: "#efd98a"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(24px, 3vw, 34px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(28px, 3.2vw, 38px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.05
  title-product:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
  body:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "tnum"
  body-lede:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.45
  body-strong:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.3
  code:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
  label-control:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.06em"
  label-column:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.09em"
  label-field:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  page-max: "1360px"
  cell-x: "14px"
  control-height: "40px"
  row-height: "44px"
components:
  code-box:
    backgroundColor: "{colors.manila}"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.none}"
    padding: "0 6px"
    height: "26px"
    width: "52px"
  code-box-brand:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.manila}"
    height: "34px"
    width: "44px"
  tab:
    backgroundColor: "{colors.chart}"
    textColor: "{colors.ink}"
    typography: "{typography.label-control}"
    rounded: "{rounded.none}"
    padding: "9px 18px 8px"
  tab-hover:
    backgroundColor: "{colors.field}"
  tab-active:
    backgroundColor: "{colors.stamp}"
    textColor: "{colors.on-stamp}"
  button:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.label-control}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "38px"
  button-hover:
    backgroundColor: "{colors.manila}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.chart}"
    typography: "{typography.label-control}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "38px"
  button-primary-hover:
    backgroundColor: "{colors.ink-soft}"
  input-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 38px 0 34px"
    height: "{spacing.control-height}"
  select-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 34px 0 12px"
    height: "{spacing.control-height}"
  segmented-option:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    padding: "0 12px"
    height: "{spacing.control-height}"
  segmented-option-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.chart}"
  table-head-cell:
    backgroundColor: "{colors.manila}"
    textColor: "{colors.ink}"
    typography: "{typography.label-column}"
    padding: "9px 14px 8px"
  table-head-cell-hover:
    backgroundColor: "{colors.manila-deep}"
  table-cell:
    backgroundColor: "{colors.chart}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "6px 14px"
    height: "{spacing.row-height}"
  table-row-hover:
    backgroundColor: "{colors.row-hover}"
  version-latest:
    textColor: "{colors.stamp}"
  box-header:
    backgroundColor: "{colors.manila}"
    textColor: "{colors.ink}"
    padding: "7px 14px 6px"
  promo-item:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.title-product}"
    padding: "11px 14px 12px"
  promo-item-hover:
    backgroundColor: "{colors.row-hover}"
  modal-header:
    backgroundColor: "{colors.manila}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "14px 18px 12px"
  spec-label:
    backgroundColor: "{colors.manila}"
    textColor: "{colors.ink}"
    padding: "7px 12px"
  genre-badge:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "3px 9px"
---

# Design System: Quad Cortex Device List

## Overview

**Creative North Star: "The Tube Chart"**

The catalogue reads like the tube chart glued inside an amp cabinet: manila label stock, one ink, and ruled boxes that tie a short position code to the real part. Every row is a lookup line: a boxed code (AMP, CAB, FX, CAP, PLG), the Quad Cortex name, the real gear, and the CorOS release it arrived in. The page is a single chart seen at once, with no cards, pills or floating panels.

Density is high and calm. Rows are 44px, rules are thin, and the condensed face packs headings, tabs and codes into narrow columns so that data gets the width. Depth comes from rule weight and manila fill, never from shadow. The only colour beyond paper and ink is a stamp red that marks where you are and what is newest.

The dark theme is the same chart under a lamp: a near-black chart ground, umber label stock, cream ink, bronze rules and a softened stamp. It changes values only, never structure.

**Key Characteristics:**
- Manila fills label surfaces only: the header strip, table head, code boxes, box header bars, spec labels and modal header.
- One ink for words and rules in light; bronze rules in dark.
- Stamp red marks only the active tab and the newest CorOS release.
- Barlow Condensed for headings, tabs, codes and controls; Barlow for data and running text.
- Square corners, ruled borders in three weights, no shadows.
- Tabular figures throughout, with versions right-aligned.

## Colors

Warm paper, one ink and a single red stamp. The palette is a printed chart rather than a screen palette.

### Primary
- **Manila Label Stock** (manila): The header strip, sticky table head, code boxes, box header bars ("From the maintainer"), spec-grid labels, modal header and button hover. It marks something as a label, not as content.
- **Deep Manila** (manila-deep): The hover state on column sort buttons, which already sit on manila. It is used nowhere else.

### Secondary
- **Stamp Red** (stamp): The active category tab's fill and the CorOS version text on rows that carry the newest release. Text on a stamp fill uses on-stamp. In dark it lifts to a coral (stamp-dark) to hold contrast on the black chart.

### Neutral
- **Chart Ground** (chart): The page, table body and modal body. Inactive tabs also sit on it so they read as cut from the page.
- **Field Paper** (field): A step brighter than the chart. Used for inputs, selects, segmented options, default buttons, the promo box body and tab hover.
- **Chart Ink** (ink): All text, and in light it also fills the brand code box, the primary button and the selected segmented option.
- **Faded Ink** (ink-soft): Secondary text such as the strip device count, field labels, the extra column, promo domains, the footer, placeholders and the Amazon icon. It is also the primary button's hover fill.
- **Rule** (rule): Every border and row rule. It equals ink in light and is bronze (rule-dark) in dark.
- **Row Hover** (row-hover): A faint manila wash behind a hovered table row or promo item.
- **Focus** (focus): The 2px focus outline. It is ink in light and turns manila (focus-dark) in dark.

### Named Rules
**The Stamp Rule.** Stamp red appears in exactly two places: the active tab and the newest-release version figure. It never marks errors, links, hovers or promotions. Its scarcity is what makes "you are here" and "new in this release" readable at a glance.

**The Label Stock Rule.** Manila fills only label surfaces (header bars, column heads, codes and spec terms) plus the hover state of default buttons. Running text, table rows and content panels sit on chart or field paper.

**The One Ink Rule.** In light, words, borders and row rules all share the one ink. In dark, the rules soften to bronze and the focus ring turns manila. Text stays one ink in both themes; its only departures are faded ink for secondary text, the stamped newest-release figure, and inverted text on ink or stamp fills.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif), weights 500 to 700
**Body Font:** Barlow (with Helvetica Neue, Arial, sans-serif), weights 400 to 700

**Character:** A narrow industrial grotesque for anything that names or labels, beside its own regular-width sibling for anything you read. The pairing comes from one family, so the chart feels printed by one shop.

### Hierarchy
- **Display** (700, clamp(24px, 3vw, 34px), 1, uppercase): The site name in the strip. 21px on phones.
- **Headline** (700, clamp(28px, 3.2vw, 38px), 1, uppercase, balanced wrap): The page heading at the top of each list.
- **Title** (700, 26px, 1.05, uppercase): The device name in the detail dialog header.
- **Title Product** (700, 21px, 1.1, 0.02em, mixed case): Product names inside the promo box. These are the only condensed names set in mixed case, because they are brand names.
- **Body** (400, 15px, 1.45, tabular figures): Table cells and general copy. 14.5px at 720px and below.
- **Body Lede** (400, 18px, 1.45, max 62ch): The intro line under the page heading. 16px on phones.
- **Body Strong** (600, 16px, 1.3): Device names in the table, which are buttons that open the detail dialog.
- **Code** (700, 17px, 1, 0.06em, uppercase): The boxed position code. 13px on phones.
- **Label Control** (600, 16 to 17px, 1, 0.06em, uppercase): Tabs, buttons and the utility links in the strip.
- **Label Column** (600, 15px, 1, 0.09em, uppercase): Table column heads.
- **Label Field** (600, 13px, 1, 0.1em, uppercase, faded ink): Form field labels directly above a control. The same tracked style also heads ruled boxes (the promo header bar) and the dialog's section headings (Specifications, Perfect for), where it names the content below.

### Named Rules
**The Two Widths Rule.** Condensed names and labels things; regular width carries data and prose. A table cell, description or lede is never set in Barlow Condensed, and a tab, code or column head is never set in Barlow.

**The Tabular Figures Rule.** The body sets `font-variant-numeric: tabular-nums`, and version figures are right-aligned, so release numbers stack in a clean column.

## Layout

The page is one centred column (page-max 1360px) with a fluid gutter (clamp(16px, 4vw, 56px)). The strip runs full-bleed manila with its content held to the same column. Below it, the intro is a two-column grid (flexible text beside a promo box up to 460px, gaps 20px by 56px). Then come the toolbar and the chart, which takes the full column width.

Controls share a 40px height so that the search box, selects, segmented switch and result count align on one baseline. The count is pushed to the right edge. Table cells pad 14px horizontally on rows at least 44px tall.

**Sticky layering:** on desktop the strip is sticky at the top, and the table head sticks directly beneath it at `var(--strip-h)`, which the app measures from the strip's height at runtime.

**Responsive behaviour:**
- **980px and below:** The intro stacks to one column. The promo box becomes a two-column grid, with its header spanning both columns and its items divided by a vertical rule. The extra column (Type, Matching cabs, IR author, Category, Plugin) is hidden.
- **720px and below:** The strip becomes static and the table head sticks at 0. Tabs become a four-column grid of ruled cells, with the last tab spanning two. Utility links collapse to icons. The strip device count, the promo descriptions and the "/" search hint are hidden. Search takes the full row and the selects share the next. The Based on column folds into the name cell as a faded second line. Code boxes shrink to 38 by 22px and cells pad 10px.
- **760px and up (dialog):** The detail dialog splits into a 340px image column and a content column, divided by a vertical rule.

## Elevation & Depth

The system is flat. No element carries a box-shadow. Depth is shown three ways: border weight (2px frames over 1.5px boxes over 1px interior rules), manila fill on label surfaces, and sticky stacking, where the strip and table head stay above scrolling rows. The single overlay is the detail dialog. It sits over an ink scrim at 55% (`rgb(26 23 18 / 0.55)`) inside a 2px ruled frame.

### Named Rules
**The Ruled, Not Raised Rule.** Separation is a ruled line, not a lift. If a new element needs to stand apart, give it a heavier rule or a manila header bar, never a shadow (soft or hard offset).

## Shapes

Every corner is square: radius 0 on boxes, controls, tabs, badges and the dialog. Borders come in three weights with fixed jobs:
- **Frame** (2px): The strip's bottom rule and the dialog's frame and header rule.
- **Box** (1.5px, `--border`): Code boxes, tabs, inputs, selects, the segmented switch, buttons, the table container, the promo box and the spec grid.
- **Rule** (1px): Row rules, column dividers, spec rows, promo item dividers, genre badges and the search key hint.

Tabs overlap by one border width (a negative right margin) so neighbours share a single rule. The tab row sits on the strip's bottom rule (a -2px margin), and the active tab's bottom border takes the stamp colour so it reads as cut through. The select chevron is a small solid triangle drawn with two hard-stop gradients in ink.

## Components

### Code Box (signature)
The chart's position marker. It is a ruled manila box (min 52 by 26px, 1.5px rule, condensed 700 at 0.06em) holding a two- or three-letter category code: AMP, CAB, FX, CAP or PLG. It appears on every table row so categories scan without reading. The brand mark is the same box inverted (ink fill, manila text, 44 by 34px) holding "QC".

### Navigation
- **Category tabs:** Ruled cells on the strip's bottom rule, with condensed uppercase labels at 17px. Inactive tabs sit on chart; hover brightens them to field. The active tab is filled with stamp red, uses on-stamp text, and carries `aria-current="page"`. On phones the tabs become a four-column grid.
- **Utility links:** Theme, GitHub and Contact sit in the strip as condensed uppercase links with an icon. They have no frame at rest, and a 1.5px rule appears on hover. On phones they collapse to icons, with the label kept for screen readers.

### Buttons
- **Shape:** Square, 1.5px rule, 38px tall, 16px side padding, condensed uppercase at 16px with 0.06em tracking.
- **Default:** Field paper with an ink rule. Hover fills it with manila. Used for the empty state's "Clear filters".
- **Primary:** Ink fill with chart text. Hover softens it to faded ink. Used for "Official product" in the dialog.
- **Text button:** The inline "Clear filters" beside the result count is underlined body text (600, 15px), not a box.
- **Focus:** All controls share a 2px focus outline offset by 2px.

### Inputs / Fields
- **Style:** 40px tall, field paper, 1.5px ink rule, square, body font at 15px. Labels sit above in the tracked faded-ink field label.
- **Search:** Has a leading search icon (14px, faded ink) and a trailing ruled "/" key hint, which hides once the field has a value.
- **Select:** Native appearance is removed, and an ink triangle chevron is drawn at the right.
- **Focus:** A 2px focus-colour outline at a 1px offset.
- **Segmented switch:** A ruled pair of condensed uppercase options ("Added in" / "Available on"). The selected option is filled with ink and uses chart text. The whole switch drops to 45% opacity when disabled (no version chosen).

### Chart Table (signature)
- **Container:** A 1.5px ruled box on the chart ground, with no radius.
- **Head:** A sticky manila row of condensed uppercase column heads at 0.09em tracking. Each head is a full-width sort button that darkens to deep manila on hover. Its arrow icon is at full strength only on the sorted column.
- **Rows:** At least 44px tall, divided by 1px horizontal and vertical rules. Hover washes the row in row-hover. Device names are 600 Barlow buttons whose underline fades in on hover. The Amazon link is a faded icon after the name.
- **Version column:** Right-aligned, weight 600. On rows from the newest release the figure is set in stamp red at weight 700.
- **Empty state:** A centred condensed uppercase line ("No devices match these filters.") above a default "Clear filters" button.

### Promo Box
A ruled field-paper box with a manila header bar ("From the maintainer"). Its items are separated by 1px rules. Each item shows the product name in condensed mixed case, the domain in faded small text, and a one-line description. Hover washes the item in row-hover and underlines the name. At 980px and below the items sit side by side, and on phones the descriptions are hidden.

### Detail Dialog
A 2px ruled chart-paper frame up to 860px wide, set 6vh from the top over the ink scrim. Its manila header holds the uppercase device title and a 36px ruled close button. Inside, the specs are a ruled definition grid with manila condensed terms beside body-text values. Genres are square 1px-ruled badges. Actions are a primary button and a default button.

## Do's and Don'ts

### Do:
- **Do** put a boxed position code on every device row, using the code box (manila, 1.5px ink rule, condensed 700).
- **Do** keep stamp red to the active tab and the newest-release version figure.
- **Do** use manila only to mark label surfaces (header bars, column heads, codes and spec terms) and as the default button's hover fill.
- **Do** separate things with ruled lines in the three fixed weights (2px frame, 1.5px box, 1px rule).
- **Do** hold controls in the toolbar to the shared 40px height so they align on one line.
- **Do** gate background transitions (120ms ease-out) behind `prefers-reduced-motion: no-preference`.
- **Do** give every new app colour a token in `:root` with a matching `[data-theme="dark"]` override.

### Don't:
- **Don't** round corners; every box, control and badge is square.
- **Don't** add box-shadows of any kind, soft or hard offset. Depth is rules and manila fill.
- **Don't** use stamp red for errors, links, hover states or promotional emphasis.
- **Don't** fill table rows, descriptions or content panels with manila.
- **Don't** set data or running text in Barlow Condensed, or tabs and codes in Barlow.
- **Don't** put a small tracked uppercase line above a heading as a kicker. The tracked label style belongs to form field labels, box header bars and the dialog's section headings (Specifications, Perfect for) only.
- **Don't** introduce decorative gradients. The only gradient in the system draws the select chevron's solid triangle.
- **Don't** use pill shapes or tinted category chips for device types. Categories are shown by the boxed code.
