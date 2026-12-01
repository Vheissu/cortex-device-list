import Aurelia from 'aurelia';
import { I18nConfiguration } from '@aurelia/i18n';
import { RouterConfiguration } from '@aurelia/router';
import { StateDefaultConfiguration } from '@aurelia/state';
import { CortexDevices } from './cortex-devices';

import { AureliaTableConfiguration } from 'aurelia2-table';

import './styles.css';
import en from './locales/en/translation.json';
import pageContent from './page-content.json';
import { initialDeviceState, deviceActionHandler } from './state/device-store';

const { pathname, hash, search } = window.location;
const legacyRoute = pathname === '/' && /^#\/?(all|amps|cabs|effects|captures|plugins)(\?.*)?$/.exec(hash);

if (legacyRoute) {
    window.location.replace(`${pageContent.pages[legacyRoute[1]].path}${legacyRoute[2] || search}`);
} else {
    Aurelia
        .register(
            AureliaTableConfiguration,
            RouterConfiguration.customize({
                useHref: false,
                historyStrategy: 'none',
            }),
            I18nConfiguration.customize((options) => {
                options.initOptions = {
                    resources: {
                        en: {
                            translation: en,
                        },
                    },
                    lng: 'en',
                    fallbackLng: 'en',
                };
            }),
            StateDefaultConfiguration.init(initialDeviceState, deviceActionHandler)
        )
        .app(CortexDevices)
        .start();
}
