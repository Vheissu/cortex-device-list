import { route } from '@aurelia/router';
import { IStore } from '@aurelia/state';
import { resolve, watch } from 'aurelia';
import { AllRoute } from './routes/all-route';
import { AmpsRoute } from './routes/amps-route';
import { CabsRoute } from './routes/cabs-route';
import { CapturesRoute } from './routes/captures-route';
import { CorosRoute } from './routes/coros-route';
import { EffectsRoute } from './routes/effects-route';
import { PluginsRoute } from './routes/plugins-route';
import { IDeviceState, DeviceAction } from './state/device-store';
import pageContent from './page-content.json';

const { guideLinks, pages, resources } = pageContent;

@route({
    routes: [
        {
            id: 'all',
            path: '',
            component: AllRoute,
        },
        {
            id: 'amps',
            path: 'amps',
            component: AmpsRoute,
        },
        {
            id: 'cabs',
            path: 'cabs',
            component: CabsRoute,
        },
        {
            id: 'effects',
            path: 'effects',
            component: EffectsRoute,
        },
        {
            id: 'captures',
            path: 'captures',
            component: CapturesRoute,
        },
        {
            id: 'plugins',
            path: 'plugins',
            component: PluginsRoute,
        },
        {
            id: 'coros',
            path: 'coros',
            component: CorosRoute,
        },
    ]
})
export class CortexDevices {
    public isDarkTheme = false;
    private readonly store = resolve(IStore) as IStore<IDeviceState, DeviceAction>;

    public readonly page = Object.values(pages).find((page) =>
        page.path === `${window.location.pathname.replace(/\/$/, '')}/`,
    ) ?? pages.all;

    public readonly tabs = [pages.all, pages.amps, pages.cabs, pages.effects, pages.captures, pages.plugins, pages.coros];

    public readonly guideLinks = guideLinks.filter((link) => link.url !== this.page.path && link.url !== pages.coros.path);
    public readonly resources = {
        ...resources,
        links: resources.links.map((link) => ({ ...link, domain: link.url.replace(/^https?:\/\//, '').replace(/\/$/, '') })),
    };

    public get state(): IDeviceState {
        return this.store.getState();
    }

    public modalClosed = (): void => {
        this.store.dispatch({ type: 'closeModal' });
    };

    public modalDialog: HTMLElement;
    public modalCloseButton: HTMLButtonElement;
    private returnFocus: HTMLElement | null = null;
    private stripObserver: ResizeObserver | null = null;

    @watch((vm: CortexDevices) => vm.state.showDetailsModal)
    modalToggled(open: boolean): void {
        if (open) {
            this.returnFocus = document.activeElement as HTMLElement;
            queueMicrotask(() => this.modalCloseButton?.focus());
        } else {
            this.returnFocus?.focus();
            this.returnFocus = null;
        }
    }

    private handleEscKey = (e: KeyboardEvent) => {
        if (!this.state.showDetailsModal) return;

        if (e.key === 'Escape') {
            this.modalClosed();
            return;
        }

        if (e.key === 'Tab' && this.modalDialog) {
            const focusable = [...this.modalDialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            } else if (!this.modalDialog.contains(document.activeElement)) {
                e.preventDefault();
                first.focus();
            }
        }
    }

    attached() {
        document.addEventListener('keydown', this.handleEscKey);
        const strip = document.querySelector<HTMLElement>('.strip');
        if (strip && 'ResizeObserver' in window) {
            this.stripObserver = new ResizeObserver(() => {
                document.documentElement.style.setProperty('--strip-h', `${strip.offsetHeight}px`);
            });
            this.stripObserver.observe(strip);
        }
        this.initializeTheme();
        document.title = this.page.title;
        document.getElementById('browse-fallback')?.remove();
    }

    detached() {
        document.removeEventListener('keydown', this.handleEscKey);
        this.stripObserver?.disconnect();
    }

    private initializeTheme() {
        const savedTheme = localStorage.getItem('cortex-theme');
        if (savedTheme === 'dark') {
            this.applyDarkTheme();
        } else {
            this.applyLightTheme();
        }
    }

    private applyDarkTheme() {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.body.setAttribute('data-theme', 'dark');
        this.isDarkTheme = true;
        localStorage.setItem('cortex-theme', 'dark');
    }

    private applyLightTheme() {
        document.documentElement.removeAttribute('data-theme');
        document.body.removeAttribute('data-theme');
        this.isDarkTheme = false;
        localStorage.setItem('cortex-theme', 'light');
    }

    toggleTheme() {
        if (this.isDarkTheme) {
            this.applyLightTheme();
        } else {
            this.applyDarkTheme();
        }
    }

    public getModalImageSrc(detail): string | null {
        const image = detail?.images?.[0]?.src || detail?.image;
        if (!image) {
            return null;
        }

        if (/^https?:\/\//.test(image)) {
            return image;
        }

        if (image.startsWith('images/')) {
            return image;
        }

        return `images/${image}`;
    }

    modalBackdropClick(event) {
        if (event.target.classList.contains('modal-overlay')) {
            this.modalClosed();
        }
    }
}
