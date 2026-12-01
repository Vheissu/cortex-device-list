import { route } from '@aurelia/router';
import { IStore } from '@aurelia/state';
import { resolve } from 'aurelia';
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
    private isDarkTheme = false;
    public isNavOpen = false;
    private readonly store = resolve(IStore) as IStore<IDeviceState, DeviceAction>;

    public readonly page = Object.values(pages).find((page) =>
        page.path === `${window.location.pathname.replace(/\/$/, '')}/`,
    ) ?? pages.all;

    public readonly tabs = [
        { ...pages.all, icon: 'bi-grid-3x3-gap' },
        { ...pages.amps, icon: 'bi-speaker' },
        { ...pages.cabs, icon: 'bi-box' },
        { ...pages.effects, icon: 'bi-sliders' },
        { ...pages.captures, icon: 'bi-record-circle' },
        { ...pages.plugins, icon: 'bi-puzzle' },
    ];

    public readonly guideLinks = guideLinks.filter((link) => link.url !== this.page.path);
    public readonly resources = this.page === pages.all || this.page === pages.captures ? resources : null;

    public get state(): IDeviceState {
        return this.store.getState();
    }

    public modalClosed = (): void => {
        this.store.dispatch({ type: 'closeModal' });
    };

    private handleEscKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && this.state.showDetailsModal) {
            this.modalClosed();
        }
    }

    attached() {
        document.addEventListener('keydown', this.handleEscKey);
        this.initializeTheme();
        document.title = this.page.title;
        document.getElementById('browse-fallback')?.remove();
    }

    detached() {
        document.removeEventListener('keydown', this.handleEscKey);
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
