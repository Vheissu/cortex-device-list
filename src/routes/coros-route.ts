import { IStore } from '@aurelia/state';
import { resolve } from 'aurelia';
import { DeviceAction, IDeviceState } from '../state/device-store';
import { versionsOf } from '../versions';

export class CorosRoute {
    private readonly store = resolve(IStore) as IStore<IDeviceState, DeviceAction>;

    /** Newest CorOS release that added devices, preselected in the finder. */
    public readonly latest = versionsOf(this.store.getState().data.all ?? [])[0] ?? '';
}
