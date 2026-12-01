# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:

- Quad Cortex and Nano Cortex owners who see a model name on the unit (for example "Brit Plexi 100 Bright") and want to know which real amp, cab or pedal it is based on, which CorOS version added it, or which plugin it needs.
- People researching the Quad Cortex before buying, who want to browse the whole catalogue of amps, cabs, effects, factory captures and plugin devices.

## Product Purpose

quadcortex.co is a free, searchable list of every Quad Cortex virtual device, with the real gear each one is modelled on and the CorOS version it arrived in. Success means a visitor finds the device they're looking for in a few seconds, on a desktop or a phone.

## Positioning

An independent, community-maintained reference. Neural DSP's own device list is the data source, but this site adds per-device pages, plugin devices, a CorOS finder, details and guides.

## Operating Context

- Visitors usually arrive from search on a device name, or open the full list and filter it.
- Main routes: All, Amps, Cabs, Effects, Captures, Plugins, the CorOS device finder (/coros/), and guides (/presets/, /four-cable-method/).
- Static pages for each device are generated at /devices/<slug>/ for SEO.

## Capabilities and Constraints

- Aurelia 2, Tailwind CSS v4, Webpack, aurelia2-table for sorting and filtering. Deployed on Vercel.
- Data lives in src/data/*.json and is synced from Neural DSP's device list.
- Light and dark themes are supported.
- Device and brand names are trademarks of their owners; the site names the real gear only for identification.

## Brand Commitments

- Name: "Quad Cortex Device List" (site: quadcortex.co). The previous visual identity (purple gradient logo, Inter) is not binding and may be replaced.
- Plugs for the maintainer's own products must be prominent: Cortex Presets (cortexpresets.com) and Preset Bridge (presetbridge.com). Amazon affiliate links on devices stay.

## Evidence on Hand

- Full device data in src/data, product images in src/images, page copy in src/page-content.json and src/guide-content.json.
- No testimonials, usage figures or reviews exist. Don't invent any.

## Product Principles

1. The lookup comes first: search and filtering must be fast and obvious on every screen size.
2. Accuracy over decoration: names, based-on models and CorOS versions follow the official list.
3. The maintainer's products are promoted clearly, but they never block the list.
4. Independent and unofficial: never imitate Neural DSP's branding.
