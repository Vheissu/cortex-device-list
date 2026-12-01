import { createFixture } from '@aurelia/testing';
import { StateDefaultConfiguration } from '@aurelia/state';
import { CustomElement } from 'aurelia';
import { DeviceTable } from '../src/components/device-table';
import { deviceActionHandler, initialDeviceState } from '../src/state/device-store';
import { compareVersions, matchesVersion, versionsOf } from '../src/versions';
import { flush } from './helper';

async function render(attrs: string) {
    const fixture = await createFixture(
        `<device-table ${attrs}></device-table>`,
        class {},
        [DeviceTable, StateDefaultConfiguration.init(initialDeviceState, deviceActionHandler)],
    );
    await fixture.startPromise;
    await flush();
    const host = fixture.appHost.querySelector('device-table') as HTMLElement;
    const table = CustomElement.for<DeviceTable>(host).viewModel;
    return { fixture, host, table };
}

describe('versions', () => {
    it('compares CorOS versions numerically', () => {
        expect(compareVersions('1.10.0', '1.9.0')).toBeGreaterThan(0);
        expect(compareVersions('4.1.0', '4.1.0')).toBe(0);
        expect(compareVersions('', '1.0.0')).toBeGreaterThan(0);
        expect(versionsOf([{ addedIn: '1.2.0' }, { addedIn: '1.10.0' }, { addedIn: '1.9.0' }, {}]))
            .toEqual(['1.10.0', '1.9.0', '1.2.0']);
    });

    it('matches an exact release or everything available on a release', () => {
        expect(matchesVersion({ addedIn: '3.0.0' }, '')).toBe(true);
        expect(matchesVersion({ addedIn: '3.0.0' }, '3.0.0')).toBe(true);
        expect(matchesVersion({ addedIn: '2.0.0' }, '3.0.0')).toBe(false);
        expect(matchesVersion({ addedIn: '2.0.0' }, '3.0.0', 'upTo')).toBe(true);
        expect(matchesVersion({ addedIn: '4.1.0' }, '3.0.0', 'upTo')).toBe(false);
        expect(matchesVersion({}, '3.0.0', 'upTo')).toBe(false);
    });
});

describe('device-table', () => {
    it('lists every device on the all view, including filter and looper effects', async () => {
        const { host, table, fixture } = await render('variant="all"');

        expect(table.rows.length).toBe(632);
        expect(host.querySelectorAll('tbody tr').length).toBe(632);

        table.selected.type = 'effect';
        await flush();
        expect(table.results.length).toBe(144);
        expect(table.results.some((row) => row.device.deviceType === 'looper')).toBe(true);

        await fixture.stop(true);
    });

    it('filters by CorOS version and sorts versions numerically', async () => {
        const { table, fixture } = await render('variant="all"');

        table.version = '4.1.0';
        expect(table.results.length).toBe(85);

        table.version = '';
        table.sortBy('version');
        const versions = table.results.map((row) => row.addedIn);
        expect(versions[0]).toBe('4.1.0');
        expect(versions[versions.length - 1]).toBe('1.0.0');

        await fixture.stop(true);
    });

    it('searches names and real gear without trademark symbols', async () => {
        const { table, fixture } = await render('variant="amps"');

        table.query = 'marshall jcm800';
        expect(table.results.map((row) => row.name)).toContain('Brit 2203');

        table.query = 'zzzz';
        expect(table.results.length).toBe(0);
        table.clearFilters();
        expect(table.results.length).toBe(96);

        await fixture.stop(true);
    });

    it('preselects a release in the CorOS finder and can show everything available on it', async () => {
        const { table, fixture } = await render('variant="all" initial-version="2.0.0" version-modes.bind="true"');

        expect(table.version).toBe('2.0.0');
        expect(table.results.length).toBe(57);

        table.versionMode = 'upTo';
        expect(table.results.length).toBe(359);

        await fixture.stop(true);
    });

    it('offers a plugin filter built from the plugin names', async () => {
        const { table, fixture } = await render('variant="plugins"');

        const plugin = table.selects.find((select) => select.id === 'plugin');
        expect(plugin.options.map((option) => option.value)).toContain('Tim Henson X');

        table.selected.plugin = 'Tim Henson X';
        expect(table.results.length).toBe(15);

        await fixture.stop(true);
    });
});
