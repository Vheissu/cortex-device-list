const fs = require('fs');
const path = require('path');
const { enrichDevices } = require('../src/data/enrichment.ts');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const siteUrl = (process.env.SITE_URL || 'https://www.quadcortex.co').replace(/\/$/, '');

const dataDir = path.join(root, 'src', 'data');
const collections = ['amps', 'cabs', 'effects', 'captures'];
const pluginFiles = ['gojira', 'plini', 'nameless', 'slo-100', 'cory-wong', 'nolly', 'parallax', 'john-mayer', 'petrucci', 'misha-mansoor', 'rabea', 'tim-henson'];
const { pages, resources, guideLinks, siteName } = require('../src/page-content.json');
const { guides } = require('../src/guide-content.json');
const appShell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const metadataStart = '<!-- page-metadata:start -->';
const metadataEnd = '<!-- page-metadata:end -->';
const fallbackMarker = '<!-- browse-fallback -->';
const fallbackEnd = '<!-- browse-fallback:end -->';
const analytics = betweenMarkers(appShell, '<!-- analytics:start -->', '<!-- analytics:end -->');

function readJson(file) {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function xmlEscape(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function clean(value) {
    return String(value || '')
        .replace(/[®™]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function slugify(value) {
    return clean(value)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

function categoryPath(device) {
    if (device.requiresPlugin) return 'plugins';
    if (device.deviceType === 'amp') return 'amps';
    if (device.deviceType === 'cab') return 'cabs';
    if (device.deviceType === 'capture') return 'captures';
    return 'effects';
}

function htmlEscape(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function betweenMarkers(html, startMarker, endMarker) {
    const start = html.indexOf(startMarker);
    const end = html.indexOf(endMarker, start + startMarker.length);
    if (start < 0 || end < 0) {
        throw new Error(`Missing ${startMarker} or ${endMarker} in the compiled app shell.`);
    }
    return html.slice(start + startMarker.length, end);
}

const details = [...readJson(path.join(dataDir, 'details.json')), ...readJson(path.join(dataDir, 'details-extra.json'))]
    .reduce((items, detail) => {
        const existingIndex = items.findIndex((item) => item.id === detail.id);

        if (existingIndex >= 0) {
            items[existingIndex] = { ...items[existingIndex], ...detail };
        } else {
            items.push(detail);
        }

        return items;
    }, []);
const ampHardware = require('../src/data/hardware-amps.json');
const cabHardware = require('../src/data/hardware-cabs.json');
const effectHardware = require('../src/data/hardware-effects.json');
const hardware = { amps: ampHardware, captures: ampHardware, cabs: cabHardware, effects: effectHardware };
const devices = collections.flatMap((collection) => enrichDevices(readJson(path.join(dataDir, `${collection}.json`)), details, hardware[collection]));
const plugins = pluginFiles.flatMap((plugin) => readJson(path.join(dataDir, 'plugins', `${plugin}.json`)));
const allDevices = [...devices, ...enrichDevices(plugins, details, effectHardware)];

// Some factory captures share a name with an amp model (for example Dumbbell ODS).
// Keep the amp at the plain slug and give the capture its own page.
const slugCounts = allDevices.reduce((counts, device) => {
    const slug = slugify(device.name);
    counts.set(slug, (counts.get(slug) || 0) + 1);
    return counts;
}, new Map());

function deviceSlug(device) {
    const slug = slugify(device.name);
    if (slugCounts.get(slug) > 1 && device.deviceType === 'capture') return `${slug}-capture`;
    return slug;
}

const urls = [
    {
        loc: `${siteUrl}/`,
        priority: '1.0',
    },
    ...Object.entries(pages).filter(([category]) => category !== 'all').map(([, page]) => ({
        loc: `${siteUrl}${page.path}`,
        priority: '0.8',
    })),
    ...guides.map((guide) => ({
        loc: `${siteUrl}${guide.path}`,
        priority: '0.8',
    })),
    ...allDevices.map((device) => ({
        loc: `${siteUrl}/devices/${deviceSlug(device)}/`,
        priority: '0.6',
    })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${xmlEscape(url.loc)}</loc>
    <changefreq>weekly</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

const searchIndex = allDevices.map((device) => {
    const image = device.seoImage && `/${device.seoImage}`;
    if (image && !fs.existsSync(path.join(dist, image))) {
        throw new Error(`Missing image for ${device.name}: ${image}`);
    }
    const category = categoryPath(device);

    return {
        id: device.id,
        name: device.name,
        basedOn: device.real,
        type: device.deviceTypeLabel || device.deviceType,
        category,
        description: device.description,
        image,
        imageKind: device.imageKind,
        imageCaption: device.imageCaption,
        imageSource: device.imageSource,
        imageLicense: device.imageLicense,
        imageCredit: device.imageCredit,
        recommendation: device.recommendation,
        productLink: device.productLink,
        referenceLink: device.referenceLink,
        amazonAffiliateLink: device.amazonAffiliateLink,
        amazonLabel: device.amazonLabel,
        url: `/devices/${deviceSlug(device)}/`,
        appUrl: pages[category].path,
        addedIn: device.addedIn,
    };
});
const latestCorOS = [...new Set(searchIndex.map((device) => device.addedIn).filter(Boolean))]
    .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))[0];

function metadataHtml({ title, description, canonicalPath, jsonLd, image }) {
    const ogImage = `${siteUrl}${image || '/og-image.png'}`;
    const canonicalUrl = htmlEscape(`${siteUrl}${canonicalPath}`);
    return `    <title>${htmlEscape(title)}</title>
    <meta name="description" content="${htmlEscape(description)}">
    <meta name="robots" content="index,follow,max-image-preview:large">
    <link rel="canonical" href="${canonicalUrl}">
    <meta property="og:site_name" content="${htmlEscape(siteName)}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${htmlEscape(title)}">
    <meta property="og:description" content="${htmlEscape(description)}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:image" content="${htmlEscape(ogImage)}">
    <meta property="og:image:alt" content="${htmlEscape(title)}">${!image ? `
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">` : ''}
    <meta name="twitter:card" content="${image ? 'summary' : 'summary_large_image'}">
    <meta name="twitter:title" content="${htmlEscape(title)}">
    <meta name="twitter:description" content="${htmlEscape(description)}">
    <meta name="twitter:image" content="${htmlEscape(ogImage)}">
    <meta name="twitter:image:alt" content="${htmlEscape(title)}">
    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;
}

function writePage(relativePath, html) {
    const dir = path.join(dist, relativePath);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const pageStyles = `    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;600&display=swap" rel="stylesheet">
    <style>
        .static-page { font: 400 16px/1.5 Barlow, "Helvetica Neue", Arial, sans-serif; margin: 0; color: #1a1712; background: #fbf7e9; font-variant-numeric: tabular-nums; }
        .static-page main, #browse-fallback { max-width: 960px; margin: 0 auto; padding: 40px 20px 56px; }
        .static-page h1, .static-page h2, #browse-fallback h1 { font-family: "Barlow Condensed", "Arial Narrow", sans-serif; font-weight: 700; text-transform: uppercase; line-height: 1; letter-spacing: 0.01em; }
        .static-page h1, #browse-fallback h1 { font-size: clamp(2rem, 6vw, 3.25rem); margin: 0 0 16px; }
        .static-page p, #browse-fallback p { font-size: 1.0625rem; line-height: 1.55; max-width: 68ch; }
        .static-page a, #browse-fallback a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
        .static-page nav, #browse-fallback nav { margin-bottom: 24px; }
        .static-page nav ol, .static-page nav ul, #browse-fallback nav ul { display: flex; flex-wrap: wrap; gap: 8px 16px; list-style: none; padding: 0; }
        .browse-table { overflow-x: auto; margin-top: 24px; border: 1.5px solid #1a1712; background: #fffdf5; }
        .browse-table table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
        .browse-table th { background: #efd98a; font: 600 0.9rem/1 "Barlow Condensed", sans-serif; text-transform: uppercase; letter-spacing: 0.09em; border-bottom: 1.5px solid #1a1712; }
        .browse-table th, .browse-table td { border-bottom: 1px solid #1a1712; padding: 10px 12px; text-align: left; vertical-align: top; }
        .static-page figure { margin: 1rem 0; }
        .static-page figcaption span { display: block; }
        .static-page figcaption { font-size: 0.9rem; }
        .static-page img { max-width: min(100%, 320px); height: auto; border: 1.5px solid #1a1712; background: #fffdf5; padding: 12px; }
        .static-page dl { display: grid; grid-template-columns: max-content 1fr; border: 1.5px solid #1a1712; max-width: 560px; }
        .static-page dt, .static-page dd { margin: 0; padding: 8px 12px; border-bottom: 1px solid #1a1712; }
        .static-page dt { background: #efd98a; font: 600 0.95rem/1.3 "Barlow Condensed", sans-serif; text-transform: uppercase; letter-spacing: 0.05em; }
    </style>`;

function browseTable(devices) {
    return `        <div class="browse-table">
            <table>
                <thead>
                    <tr><th scope="col">Device</th><th scope="col">Based on</th><th scope="col">Type</th><th scope="col">Added in</th></tr>
                </thead>
                <tbody>
${devices.map((device) => `                    <tr>
                        <td><a href="${htmlEscape(device.url)}">${htmlEscape(device.name)}</a></td>
                        <td>${htmlEscape(device.basedOn)}</td>
                        <td>${htmlEscape(device.type)}</td>
                        <td>${htmlEscape(device.addedIn)}</td>
                    </tr>`).join('\n')}
                </tbody>
            </table>
        </div>`;
}

function guideNavigation(currentPath) {
    const links = guideLinks.filter((link) => link.url !== currentPath);
    return `        <nav aria-label="Quad Cortex guides and tools">
            <ul>
${links.map((link) => `                <li><a href="${htmlEscape(link.url)}">${htmlEscape(link.label)}</a></li>`).join('\n')}
            </ul>
        </nav>`;
}

function browseFallback(category, page, devices) {
    const navItems = Object.entries(pages)
        .filter(([key]) => key !== 'coros')
        .map(([, entry]) => `                <li><a href="${htmlEscape(entry.path)}"${entry === page ? ' aria-current="page"' : ''}>${htmlEscape(entry.navLabel)}</a></li>`);
    const reference = page.reference ? `
        <p><a href="${htmlEscape(page.reference.url)}">${htmlEscape(page.reference.label)}</a></p>` : '';
    const resourceSection = category === 'all' || category === 'captures' ? `
        <section aria-labelledby="browse-resources">
            <h2 id="browse-resources">${htmlEscape(resources.heading)}</h2>
${resources.links.map((link) => `            <p><a href="${htmlEscape(link.url)}">${htmlEscape(link.name)}</a>. ${htmlEscape(link.description)}</p>`).join('\n')}
        </section>` : '';
    const versionHeading = category === 'coros' && devices.length ? `        <h2>Devices added in CorOS ${htmlEscape(latestCorOS)}</h2>` : '';

    return `    <main id="browse-fallback">
        <nav aria-label="Device categories">
            <ul>
${navItems.join('\n')}
            </ul>
        </nav>
        <h1>${htmlEscape(page.heading)}</h1>
        <p>${htmlEscape(page.intro)}</p>${reference}
${guideNavigation(page.path)}
${versionHeading}
${devices.length ? browseTable(devices) : ''}${resourceSection}
    </main>`;
}

const originalMetadata = betweenMarkers(appShell, metadataStart, metadataEnd);
if (!appShell.includes(fallbackMarker)) {
    throw new Error(`Missing ${fallbackMarker} in the compiled app shell.`);
}
const originalFallback = appShell.includes(fallbackEnd)
    ? betweenMarkers(appShell, fallbackMarker, fallbackEnd)
    : null;
const fallbackSlot = originalFallback === null ? fallbackMarker : `${fallbackMarker}${originalFallback}${fallbackEnd}`;

for (const [category, page] of Object.entries(pages)) {
    const isHome = category === 'all';
    const categoryDevices = isHome ? [] : searchIndex.filter((device) => (
        category === 'coros' ? device.addedIn === latestCorOS : device.category === category
    ));
    const jsonLd = isHome
        ? {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: siteName,
            url: `${siteUrl}/`,
            description: page.description,
        }
        : {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: page.heading,
            description: page.description,
            url: `${siteUrl}${page.path}`,
            numberOfItems: categoryDevices.length,
            itemListElement: categoryDevices.map((device, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: `${siteUrl}${device.url}`,
                name: device.name,
            })),
        };
    const metadata = metadataHtml({
        title: page.title,
        description: page.description,
        canonicalPath: page.path,
        jsonLd,
    });
    const html = appShell
        .replace(`${metadataStart}${originalMetadata}${metadataEnd}`, () => `${metadataStart}
${metadata}
${pageStyles}
    ${metadataEnd}`)
        .replace(fallbackSlot, () => `${fallbackMarker}
${browseFallback(category, page, categoryDevices)}
    ${fallbackEnd}`);

    writePage(page.path.slice(1), html);
}

const categoryDeviceTypes = {
    amps: 'amp model',
    cabs: 'cabinet model',
    captures: 'factory capture',
    plugins: 'plugin block',
};
const sourcePrepositions = {
    captures: 'of',
    plugins: 'from',
};
function breadcrumbNavigation(crumbs) {
    const current = crumbs[crumbs.length - 1];
    return `        <nav aria-label="Breadcrumb">
            <ol>
${crumbs.slice(0, -1).map((crumb) => `                <li><a href="${htmlEscape(crumb.path)}">${htmlEscape(crumb.name)}</a></li>`).join('\n')}
                <li aria-current="page">${htmlEscape(current.name)}</li>
            </ol>
        </nav>`;
}

function breadcrumbData(crumbs) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: `${siteUrl}${crumb.path}`,
        })),
    };
}

function standalonePage(metadata, body) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">${analytics}
${metadataHtml(metadata)}
${pageStyles}
</head>
<body class="static-page">
    <main>
${body}
    </main>
</body>
</html>
`;
}

for (const device of searchIndex) {
    const page = pages[device.category];
    const type = categoryDeviceTypes[device.category] || `${device.type === 'EQ' ? device.type : device.type.toLowerCase()} block`;
    const basedOn = clean(device.basedOn);
    const reference = basedOn ? ` ${sourcePrepositions[device.category] || 'based on'} ${basedOn}` : '';
    const lede = `${clean(device.name)} is a Quad Cortex ${type}${reference}.`;
    const description = device.addedIn ? `${lede} Added in CorOS ${device.addedIn}.` : lede;
    const title = [clean(device.name), basedOn, `Quad Cortex ${type}`].filter(Boolean).join(' | ');
    const crumbs = [
        { name: pages.all.heading, path: pages.all.path },
        { name: page.heading, path: page.path },
        { name: device.name, path: device.url },
    ];
    const specs = [
        [device.category === 'plugins' ? 'Plugin source' : 'Based on', device.basedOn],
        ['Type', device.type],
        ['Added in', device.addedIn ? `CorOS ${device.addedIn}` : ''],
    ].filter(([, value]) => value);
    const metadata = {
        title,
        description,
        canonicalPath: device.url,
        image: device.image,
        jsonLd: breadcrumbData(crumbs),
    };
    const body = `${breadcrumbNavigation(crumbs)}
        <h1>${htmlEscape(device.name)}</h1>
        <p>${htmlEscape(device.description)}</p>
        ${device.image ? `<figure><img src="${htmlEscape(device.image)}" alt="${htmlEscape(device.imageCaption)}">
            <figcaption><span>${htmlEscape(device.imageCaption)}</span> ${device.imageSource ? `<a href="${htmlEscape(device.imageSource)}">${htmlEscape(device.imageCredit || 'Image source')}</a>` : htmlEscape(device.imageCredit)} ${device.imageLicense ? `<a href="${htmlEscape(device.imageLicense)}">Image licence</a>` : ''}</figcaption></figure>` : ''}
        <dl>
${specs.map(([label, value]) => `            <dt>${htmlEscape(label)}</dt><dd>${htmlEscape(value)}</dd>`).join('\n')}
        </dl>
        ${device.recommendation ? `<h2>Playing tip</h2><p>${htmlEscape(device.recommendation)}</p>` : ''}
        ${device.productLink ? `<p><a href="${htmlEscape(device.productLink)}">Product details</a></p>` : ''}
        ${device.referenceLink ? `<p><a href="${htmlEscape(device.referenceLink)}">Model reference</a></p>` : ''}
        ${device.amazonAffiliateLink ? `<p><a href="${htmlEscape(device.amazonAffiliateLink)}" rel="sponsored noopener">${htmlEscape(device.amazonLabel)}</a></p>
        <p><small>As an Amazon Associate I earn from qualifying purchases.</small></p>` : ''}
${guideNavigation(device.url)}`;
    writePage(device.url.slice(1), standalonePage(metadata, body));
}

for (const guide of guides) {
    const crumbs = [
        { name: pages.all.heading, path: pages.all.path },
        { name: guide.heading, path: guide.path },
    ];
    const sections = guide.sections.map((section) => {
        const paragraphs = (section.paragraphs || []).map((paragraph) => `            <p>${htmlEscape(paragraph)}</p>`);
        const steps = section.steps?.length ? `
            <ol>
${section.steps.map((step) => `                <li>${htmlEscape(step)}</li>`).join('\n')}
            </ol>` : '';
        const links = (section.links || []).map((link) => `            <p><a href="${htmlEscape(link.url)}">${htmlEscape(link.label)}</a></p>`);
        return `        <section>
            <h2>${htmlEscape(section.heading)}</h2>
${paragraphs.join('\n')}${steps}
${links.join('\n')}
        </section>`;
    });
    const body = `${breadcrumbNavigation(crumbs)}
        <h1>${htmlEscape(guide.heading)}</h1>
        <p>${htmlEscape(guide.intro)}</p>
${sections.join('\n')}
${guideNavigation(guide.path)}`;
    const metadata = {
        title: guide.title,
        description: guide.description,
        canonicalPath: guide.path,
        jsonLd: breadcrumbData(crumbs),
    };
    writePage(guide.path.slice(1), standalonePage(metadata, body));
}

fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`);
fs.writeFileSync(path.join(dist, 'devices.json'), `${JSON.stringify(searchIndex, null, 2)}\n`);

console.log(`Generated SEO assets for ${allDevices.length} devices.`);
