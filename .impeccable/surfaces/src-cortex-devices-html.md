---
version: 1
slug: "src-cortex-devices-html"
primary_target: "src/cortex-devices.html"
related_targets: ["src/routes","src/views"]
---

# Device list surfaces

Scope: the app shell and every list route (All, Amps, Cabs, Effects, Captures, Plugins, CorOS finder) plus the device detail dialog. Mode: Operate.

Job: find a device by its Quad Cortex name or by the real gear, filter by type and CorOS version, and open its details. The maintainer's products (Cortex Presets, Preset Bridge) are promoted prominently without blocking the list.

## Direction contract

THESIS: The catalogue as an amp's tube chart: a ruled lookup chart where every row ties a boxed position code to the real part. It refuses the SaaS card table with purple pills.

OWN-WORLD: Manila label stock (#efd98a) for the header strip, table head and code boxes; a warm chart ground (#fbf7e9); one ink (#1a1712) for every rule, border and word; stamp red (#b3261e) only for the active tab and the newest CorOS release. Barlow Condensed in uppercase for headings, tabs and codes; Barlow for data. Square corners, 1.5px ink borders, 1px row rules, no shadows. Dark theme: a lamp-black chart with manila turned to ink.

STORY: Visitors see the whole chart at once, type a name or real model, narrow by type and version, and read the row. Codes (AMP, CAB, FX, CAP, PLG) let them scan categories without reading.

FIRST VIEWPORT: Manila strip with the title, the device count and tab-shaped category navigation sitting on its bottom rule. Below it, the intro line with the filter toolbar (search, type, CorOS version, result count) on the left and a ruled "From the maintainer" box on the right. Then the chart, whose manila header row sticks under the strip while it scrolls.

FORM: Tube Chart, candidate 1 of my ordered list (Impeccable's pick, chosen by the user over the rolled candidate 5). seed:79d39a8f698d9bb0. Signature move: boxed position codes on every row, with the newest release stamped in red.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
