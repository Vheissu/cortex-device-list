import ampHardware from '../src/data/hardware-amps.json';
import cabHardware from '../src/data/hardware-cabs.json';
import effectHardware from '../src/data/hardware-effects.json';
import { existsSync } from 'fs';
import { resolve } from 'path';
import { Data } from '../src/data';
import { initialDeviceState } from '../src/state/device-store';

type TestDevice = {
    id?: string;
    detailsId?: string;
    images?: { src: string }[];
    seoImage?: string;
    name?: string;
    description?: string;
    amazonAffiliateLink?: string;
    meta?: { label: string; value: string }[];
};

const releasedDeviceBuckets = [
    Data.amps,
    Data.cabs,
    Data.effects,
    Data.captures,
    Data.plugins,
];

describe('device data', () => {
    it('matches the current released Quad Cortex catalogue totals', () => {
        expect({
            amps: Data.amps.length,
            cabsAndIrLoaders: Data.cabs.length,
            effects: Data.effects.length,
            captures: Data.captures.length,
            plugins: Data.plugins.length,
        }).toEqual({
            amps: 96,
            cabsAndIrLoaders: 78,
            effects: 144,
            captures: 164,
            plugins: 150,
        });

        expect(releasedDeviceBuckets.reduce((total, devices) => total + devices.length, 0)).toBe(632);
    });

    it('does not list the same released device twice within a category', () => {
        releasedDeviceBuckets.forEach((devices) => {
            const names = devices.map((device) => device.name);

            expect(new Set(names).size).toBe(names.length);
        });
    });

    it('tracks the current CorOS and plugin compatibility releases', () => {
        const corOsFourDevices = Data.effects
            .filter((device) => device.addedIn === '4.0.0')
            .map((device) => device.name)
            .sort();
        const corOsThreeTwoPlugins = Data.plugins.filter((device) => [
            'Archetype: Cory Wong X',
            'Archetype: Nolly X',
            'Parallax X',
        ].some((pluginName) => device.real.startsWith(pluginName)));

        expect(corOsFourDevices).toEqual([
            'Blossom (ST)',
            'Nordic Concert Hall (ST)',
            'Phase Doctor',
            'Studio Plate 70 (ST)',
        ]);
        expect(Data.captures).toEqual(expect.arrayContaining([
            expect.objectContaining({ name: 'Brit 2203 87', addedIn: '3.3.0' }),
        ]));
        expect(corOsThreeTwoPlugins).toHaveLength(32);
        expect(corOsThreeTwoPlugins.every((device) => device.addedIn === '3.2.0')).toBe(true);
        expect(Data.plugins.every((device) => device.requiresPlugin === true)).toBe(true);
    });

    it('includes the CorOS 4.1.0 devices and plugin compatibility batch', () => {
        const corOsFourOneEffects = Data.effects
            .filter((device) => device.addedIn === '4.1.0')
            .map((device) => device.name)
            .sort();
        const pluginCounts = [
            'Archetype: John Mayer X',
            'Archetype: Petrucci X',
            'Archetype: Misha Mansoor X',
            'Archetype: Rabea X',
            'Archetype: Tim Henson X',
        ].map((pluginName) => Data.plugins.filter((device) => device.real.startsWith(`${pluginName} - `)).length);

        expect(corOsFourOneEffects).toEqual([
            'Arpeggio Delay',
            'Crystal Delay',
            'Douglas Shining Comp (M)',
            'Glitch',
            'Multivoicer',
            'Plugin Parametric-4',
            'Ring Modulator',
            'Vintage Digital',
        ]);
        expect(pluginCounts).toEqual([18, 16, 16, 12, 15]);
    });

    it('uses the Douglas names Neural DSP adopted in CorOS 4.1.0', () => {
        const allNames = [...Data.cabs, ...Data.effects, ...Data.captures].map((device) => device.name);

        expect(allNames.filter((name) => /darkglass|microtubes/i.test(name))).toEqual([]);
        expect(allNames).toEqual(expect.arrayContaining(['210 Douglas Neo', 'Douglas MT 3K', 'Douglas B7K']));
    });

    it('gives every native device and capture a CorOS version', () => {
        const missingVersion = [...Data.amps, ...Data.cabs, ...Data.effects, ...Data.captures]
            .filter((device) => !device.addedIn)
            .map((device) => device.name);

        expect(missingVersion).toEqual([]);
    });

    it('keeps device page slugs unique once same-named captures get their own suffix', () => {
        const slugify = (value: string) => value.toLowerCase().replace(/[®™]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const devices = [...Data.amps, ...Data.cabs, ...Data.effects, ...Data.captures, ...Data.plugins];
        const baseSlugs = devices.map((device) => slugify(device.name));
        const slugs = devices.map((device, index) => {
            const shared = baseSlugs.filter((slug) => slug === baseSlugs[index]).length > 1;
            return shared && device.deviceType === 'capture' ? `${baseSlugs[index]}-capture` : baseSlugs[index];
        });
        const duplicates = slugs.filter((slug, index) => slugs.indexOf(slug) !== index);

        expect(duplicates).toEqual([]);
    });

    it('keeps every explicit detailsId in the searchable data connected to a detail record', () => {
        const detailsIds = new Set(Data.details.map((detail) => detail.id));
        const devices: TestDevice[] = [
            ...Data.amps,
            ...Data.cabs,
            ...Data.effects,
            ...Data.captures,
            ...Data.plugins,
        ];
        const missingDetails = devices
            .map((device) => device.detailsId)
            .filter(Boolean)
            .filter((detailId) => !detailsIds.has(detailId));

        expect(missingDetails).toEqual([]);
    });

    it('enriches Cortex devices with descriptions, images and affiliate data from their detail record', () => {
        const rolandJazzChorus = Data.amps.find((amp) => amp.detailsId === 'roland-jc120') as TestDevice | undefined;

        expect(rolandJazzChorus).toEqual(expect.objectContaining({
            name: 'Rols Jazz CH120',
            brand: 'Roland',
            description: expect.stringContaining('solid-state stereo combo'),
            amazonAffiliateLink: expect.stringContaining('tag=figurated-22'),
        }));
        expect(rolandJazzChorus?.seoImage).toBe(`images/${rolandJazzChorus?.images?.[0]?.src}`);
        expect(rolandJazzChorus?.amazonAffiliateLink).toContain('/dp/B010TWNTZG');
    });

    it('merges detail-only affiliate additions without losing the base detail content', () => {
        const bd2Detail = Data.details.find((detail) => detail.id === 'bd-2');

        expect(bd2Detail).toEqual(expect.objectContaining({
            id: 'bd-2',
            amazonAffiliateLink: expect.stringContaining('BOSS+BD-2+Blues+Driver'),
        }));
        expect(bd2Detail?.name).toBeTruthy();
        expect(bd2Detail?.description).toBeTruthy();
    });

    it('connects each hardware reference to its catalogue entries and its photo', () => {
        const groups = [
            { hardware: ampHardware, devices: [...Data.amps, ...Data.captures] },
            { hardware: cabHardware, devices: Data.cabs },
            { hardware: effectHardware, devices: [...Data.effects, ...Data.plugins] },
        ];
        for (const { hardware, devices } of groups) {
            const models = new Set(devices.map((device) => device.real));
            for (const [model, reference] of Object.entries(hardware)) {
                expect(models.has(model)).toBe(true);
                expect(existsSync(resolve(__dirname, '../src/images', reference.image))).toBe(true);
                expect(reference.imageCaption).toBeTruthy();
            }
        }
    });

    it('has a local, captioned photo for every catalogue entry with a named hardware source', () => {
        const hardware = [
            ...Data.amps,
            ...Data.captures,
            ...Data.cabs.filter((device) => device.real !== 'IR Loader'),
            ...Data.effects.filter((device) => device.real && !/Valhalla VintageVerb|Archetype:/.test(device.real)),
            ...Data.plugins.filter((device) => /Horizon Devices|Soldano SLO-100 X - Guitar Amplifier|Fortin Nameless Suite X - (Zuul|Grind|Hexdrive)/.test(device.real)),
        ];

        const missing = hardware.filter((device) => !device.imageCaption || !device.image
            || !existsSync(resolve(__dirname, '../src/images', device.image)));
        expect(missing.map((device) => device.name)).toEqual([]);
    });

    it('gives players a starting point for each block and keeps buying links tied to named gear', () => {
        const devices = releasedDeviceBuckets.flat();
        expect(devices.filter((device) => !device.recommendation).map((device) => device.name)).toEqual([]);
        const irLoader = Data.cabs.find((device) => device.real === 'IR Loader');
        const plugin = Data.plugins.find((device) => device.name === 'Tim Henson Reverb');
        const original = Data.effects.find((device) => device.name === 'Glitch');
        for (const device of [irLoader, plugin, original]) {
            expect(device?.image).toBeUndefined();
            expect(device?.amazonAffiliateLink).toBeUndefined();
        }
        expect(plugin?.productLink).toBe('https://neuraldsp.com/plugins/archetype-tim-henson');
        for (const device of devices.filter((entry) => entry.amazonAffiliateLink)) {
            const url = new URL(device.amazonAffiliateLink);
            expect(url.origin).toBe('https://www.amazon.com.au');
            expect(url.searchParams.get('tag')).toBe('figurated-22');
            if (url.pathname === '/s') expect(device.amazonLabel).toBe('Search Amazon AU');
            else expect(url.pathname).toMatch(/^\/dp\/[A-Z0-9]{10}$/);
        }
    });

    it('builds sorted state buckets without details leaking into the all-devices list', () => {
        const state = initialDeviceState;
        const expectedAllCount = state.data.amps.length
            + state.data.cabs.length
            + state.data.effects.length
            + state.data.captures.length
            + state.data.plugins.length;

        expect(state.data.all).toHaveLength(expectedAllCount);
        expect(state.data.all).not.toContain(state.data.details[0]);
        expect(state.data.amps[0].name.localeCompare(state.data.amps[1].name)).toBeLessThanOrEqual(0);
    });
});
