/**
 * CorOS version helpers. Versions are compared numerically, part by part,
 * so 1.10.0 sorts after 1.9.0. Devices without a version sort last.
 */
export function compareVersions(a?: string, b?: string): number {
    if (!a && !b) return 0;
    if (!a) return 1;
    if (!b) return -1;

    const pa = a.split('.').map((part) => Number.parseInt(part, 10) || 0);
    const pb = b.split('.').map((part) => Number.parseInt(part, 10) || 0);
    const length = Math.max(pa.length, pb.length);

    for (let i = 0; i < length; i++) {
        const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
        if (diff !== 0) return diff;
    }

    return 0;
}

/** Every distinct version in the list, newest first. */
export function versionsOf(devices: { addedIn?: string }[]): string[] {
    return [...new Set(devices.map((device) => device.addedIn).filter(Boolean) as string[])]
        .sort((a, b) => compareVersions(b, a));
}

export type VersionMode = 'exact' | 'upTo';

/**
 * True when a device matches the selected version. An empty selection
 * matches everything. 'exact' means added in that release; 'upTo' means
 * available on a unit running that release.
 */
export function matchesVersion(device: { addedIn?: string }, version: string, mode: VersionMode = 'exact'): boolean {
    if (!version) return true;
    if (!device.addedIn) return false;
    return mode === 'exact'
        ? compareVersions(device.addedIn, version) === 0
        : compareVersions(device.addedIn, version) <= 0;
}
