import { IStore } from '@aurelia/state';
import { resolve } from 'aurelia';
import { DeviceAction, IDeviceState } from '../state/device-store';

const categories = [
    { id: 'amps', label: 'Amps' },
    { id: 'cabs', label: 'Cabs' },
    { id: 'effects', label: 'Effects' },
    { id: 'captures', label: 'Captures' },
    { id: 'plugins', label: 'Plugins' },
] as const;

interface Device {
    name: string;
    real?: string;
    addedIn: string;
}

function searchText(value: string): string {
    return value.replace(/[®™]/g, '').trim().toLowerCase();
}

export class CorosRoute {
    private readonly store = resolve(IStore) as IStore<IDeviceState, DeviceAction>;

    public readonly categories = categories;

    private readonly devices = this.categories.flatMap((category) => {
        const devices: Device[] = this.store.getState().data[category.id];
        return devices.map((device) => ({ category, device }));
    }).sort((a, b) => a.device.name.localeCompare(b.device.name));

    public readonly versions = [...new Set(this.devices.map(({ device }) => device.addedIn).filter(Boolean))]
        .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }));

    public version = this.versions[0] ?? '';
    public category = '';
    public query = '';

    public get results() {
        const version = this.version;
        const category = this.category;
        const query = searchText(this.query);

        return this.devices.filter((entry) => (
            entry.device.addedIn === version &&
            (!category || entry.category.id === category) &&
            (!query || searchText(entry.device.name).includes(query) || searchText(entry.device.real ?? '').includes(query))
        ));
    }

    public showDetails(device: Device): void {
        this.store.dispatch({ type: 'showDetails', device });
    }
}
