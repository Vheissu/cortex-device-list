import { IStore } from '@aurelia/state';
import { bindable, resolve } from 'aurelia';
import { DeviceAction, IDeviceState } from '../state/device-store';
import { compareVersions, matchesVersion, VersionMode, versionsOf } from '../versions';

export type Variant = 'all' | 'amps' | 'cabs' | 'effects' | 'captures' | 'plugins';
type Category = 'amp' | 'cab' | 'effect' | 'capture' | 'plugin';
type SortKey = 'code' | 'name' | 'real' | 'extra' | 'version';

interface Option {
    value: string;
    label: string;
}

interface Select {
    id: string;
    label: string;
    allLabel: string;
    options: Option[];
    test: (device: Row, value: string) => boolean;
}

interface Row {
    device: any;
    category: Category;
    name: string;
    real: string;
    extra: string;
    addedIn: string;
    search: string;
    amazon: string | null;
}

const codes: Record<Category, string> = { amp: 'AMP', cab: 'CAB', effect: 'FX', capture: 'CAP', plugin: 'PLG' };
const categoryOrder: Category[] = ['amp', 'cab', 'effect', 'capture', 'plugin'];
const categoryLabels: Record<Category, string> = {
    amp: 'Amp', cab: 'Cab', effect: 'Effect', capture: 'Capture', plugin: 'Plugin',
};
const datasets: Record<Exclude<Variant, 'all'>, Category> = {
    amps: 'amp', cabs: 'cab', effects: 'effect', captures: 'capture', plugins: 'plugin',
};
const extraLabels: Record<Variant, string> = {
    all: 'Type', amps: 'Matching cabs', cabs: 'IR author', effects: 'Category', captures: '', plugins: 'Plugin',
};
const instruments: Option[] = [{ value: 'guitar', label: 'Guitar' }, { value: 'bass', label: 'Bass' }];

function plain(value: unknown): string {
    return String(value ?? '').replace(/[®™]/g, '').toLowerCase();
}

function titleCase(value: string): string {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

function optionsFrom(values: string[]): Option[] {
    return [...new Set(values.filter(Boolean))]
        .sort((a, b) => a.localeCompare(b))
        .map((value) => ({ value, label: value }));
}

export function pluginName(device: { real?: string }): string {
    const real = device.real ?? '';
    return real.includes(' - ') ? real.split(' - ')[0].replace(/^Archetype:\s*/, '') : real;
}

export class DeviceTable {
    @bindable variant: Variant = 'all';
    /** Version selected on first render; empty means all versions. */
    @bindable initialVersion = '';
    /** Show the "Added in / Available on" switch (CorOS finder). */
    @bindable versionModes = false;

    private readonly store = resolve(IStore) as IStore<IDeviceState, DeviceAction>;

    public rows: Row[] = [];
    public selects: Select[] = [];
    public versions: string[] = [];
    public latestVersion = '';
    public extraLabel = '';

    public query = '';
    public selected: Record<string, string> = {};
    public version = '';
    public versionMode: VersionMode = 'exact';
    public sortKey: SortKey = 'name';
    public sortDir = 1;

    public searchInput: HTMLInputElement;
    private details = new Map<string, any>();

    binding(): void {
        const data = this.store.getState().data;
        this.details = new Map((data.details ?? []).map((detail) => [detail.id, detail]));
        const sources: [Category, any[]][] = this.variant === 'all'
            ? categoryOrder.map((category) => [category, data[`${category}s`] ?? []])
            : [[datasets[this.variant], data[this.variant] ?? []]];

        this.extraLabel = extraLabels[this.variant];
        this.rows = sources.flatMap(([category, devices]) => devices.map((device) => this.toRow(device, category)));
        this.versions = versionsOf(this.rows);
        this.latestVersion = versionsOf([...categoryOrder.flatMap((c) => data[`${c}s`] ?? [])])[0] ?? '';
        this.selects = this.buildSelects();
        this.selected = Object.fromEntries(this.selects.map((select) => [select.id, '']));
        this.version = this.versions.includes(this.initialVersion) ? this.initialVersion : '';
        if (this.variant === 'all') this.sortKey = 'code';
    }

    attached(): void {
        document.addEventListener('keydown', this.focusSearch);
    }

    detached(): void {
        document.removeEventListener('keydown', this.focusSearch);
    }

    private readonly focusSearch = (event: KeyboardEvent): void => {
        const target = event.target as HTMLElement;
        if (event.key !== '/' || ['INPUT', 'SELECT', 'TEXTAREA'].includes(target?.tagName)) return;
        event.preventDefault();
        this.searchInput?.focus();
    };

    private toRow(device: any, category: Category): Row {
        const extra = this.extraFor(device, category);
        return {
            device,
            category,
            name: device.name ?? '',
            real: device.real ?? '',
            extra,
            addedIn: device.addedIn ?? '',
            search: plain([device.name, device.real, device.brand, device.model, device.searchKeywords, extra].join(' ')),
            amazon: this.details.get(device.detailsId || device.id)?.amazonAffiliateLink ?? null,
        };
    }

    private extraFor(device: any, category: Category): string {
        switch (this.variant) {
            case 'all': return categoryLabels[category];
            case 'amps': return (device.cabs ?? [])
                .map((id: string) => this.store.getState().data.cabs?.find((cab) => cab.id === id)?.name)
                .filter(Boolean)
                .join(', ');
            case 'cabs': return device.irAuthor ?? '';
            case 'effects': return device.deviceTypeLabel ?? titleCase(device.deviceType ?? '');
            case 'plugins': return pluginName(device);
            default: return '';
        }
    }

    private buildSelects(): Select[] {
        const instrument: Select = {
            id: 'instrument',
            label: 'Instrument',
            allLabel: 'Guitar and bass',
            options: instruments,
            test: (row, value) => row.device.type === value,
        };

        switch (this.variant) {
            case 'all':
                return [{
                    id: 'type',
                    label: 'Type',
                    allLabel: 'All types',
                    options: categoryOrder.map((category) => ({ value: category, label: `${categoryLabels[category]}s` })),
                    test: (row, value) => row.category === value,
                }];
            case 'amps':
                return [instrument];
            case 'cabs':
                return [instrument, {
                    id: 'author',
                    label: 'IR author',
                    allLabel: 'All IR authors',
                    options: optionsFrom(this.rows.map((row) => row.extra)),
                    test: (row, value) => row.extra === value,
                }];
            case 'effects':
                return [{
                    id: 'category',
                    label: 'Category',
                    allLabel: 'All categories',
                    options: optionsFrom(this.rows.map((row) => row.extra)),
                    test: (row, value) => row.extra === value,
                }, instrument];
            case 'plugins':
                return [{
                    id: 'plugin',
                    label: 'Plugin',
                    allLabel: 'All plugins',
                    options: optionsFrom(this.rows.map((row) => row.extra)),
                    test: (row, value) => row.extra === value,
                }];
            default:
                return [];
        }
    }

    public get results(): Row[] {
        const query = plain(this.query).trim();
        const terms = query ? query.split(/\s+/) : [];
        const version = this.version;
        const mode = this.versionMode;
        const active = this.selects.filter((select) => this.selected[select.id]);
        const key = this.sortKey;
        const dir = this.sortDir;

        return this.rows
            .filter((row) => terms.every((term) => row.search.includes(term))
                && matchesVersion(row, version, mode)
                && active.every((select) => select.test(row, this.selected[select.id])))
            .sort((a, b) => this.compare(a, b, key) * dir || a.name.localeCompare(b.name));
    }

    private compare(a: Row, b: Row, key: SortKey): number {
        switch (key) {
            case 'code': return categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
            case 'version': return compareVersions(a.addedIn, b.addedIn);
            case 'real': return plain(a.real).localeCompare(plain(b.real));
            case 'extra': return a.extra.localeCompare(b.extra);
            default: return a.name.localeCompare(b.name, undefined, { numeric: true });
        }
    }

    public sortBy(key: SortKey): void {
        if (this.sortKey === key) {
            this.sortDir = -this.sortDir;
        } else {
            this.sortKey = key;
            this.sortDir = key === 'version' ? -1 : 1;
        }
    }

    public ariaSort(key: SortKey): string | null {
        if (this.sortKey !== key) return null;
        return this.sortDir === 1 ? 'ascending' : 'descending';
    }

    public get isFiltered(): boolean {
        return Boolean(this.query || this.version || Object.values(this.selected).some(Boolean));
    }

    public clearFilters(): void {
        this.query = '';
        this.version = '';
        for (const id of Object.keys(this.selected)) this.selected[id] = '';
    }

    public code(row: Row): string {
        return codes[row.category];
    }

    public showDetails(row: Row): void {
        this.store.dispatch({ type: 'showDetails', device: row.device });
    }
}
