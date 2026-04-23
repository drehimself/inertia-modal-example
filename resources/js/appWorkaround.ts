import { createInertiaApp } from '@inertiajs/vue3';
import { initializeTheme } from '@/composables/useAppearance';
import AppLayout from '@/layouts/AppLayout.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';
import SettingsLayout from '@/layouts/settings/Layout.vue';
import { initializeFlashToast } from '@/lib/flashToast';
import type { ModalResponseData } from '@inertiaui/modal-vue';
import { useModalStack, withInertiaModal } from '@inertiaui/modal-vue';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
type ModalPageProps = { _inertiaui_modal?: ModalResponseData & { baseUrl?: string | null } };
type InitialInertiaPage = { url?: string; props?: ModalPageProps & Record<string, unknown> } & Record<string, unknown>;

function getInitialPageData(): InitialInertiaPage | null {
    if (typeof document === 'undefined') {
        return null;
    }

    const fromScript = document.querySelector('script[data-page="app"]')?.textContent;

    if (fromScript) {
        try {
            return JSON.parse(fromScript);
        } catch {
            // no-op
        }
    }

    const fromDataset = document.getElementById('app')?.dataset?.page;

    if (fromDataset) {
        try {
            return JSON.parse(fromDataset);
        } catch {
            // no-op
        }
    }

    return null;
}

const initialPageData = getInitialPageData();
const initialModalData = initialPageData?.props?._inertiaui_modal ?? null;

if (initialPageData?.url && initialModalData?.url) {
    initialPageData.url = initialModalData.url;
}

const app = createInertiaApp({
    page: (initialPageData ?? undefined) as any,
    withApp(app: any) {
        withInertiaModal(app as any);
    },
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'Welcome':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    progress: {
        color: '#4B5563',
    },
});

void app.then(() => {
    if (!initialModalData) {
        return;
    }

    const modalStack = useModalStack();
    modalStack.setBaseUrl(initialModalData.baseUrl ?? null);

    let attempts = 0;
    const maxAttempts = 20;

    const hydrateInitialModal = (): void => {
        void modalStack.pushFromResponseData(initialModalData).catch(() => {
            attempts += 1;

            if (attempts >= maxAttempts) {
                return;
            }

            setTimeout(hydrateInitialModal, 25);
        });
    };

    hydrateInitialModal();
});

// This will set light / dark mode on page load...
initializeTheme();

// This will listen for flash toast data from the server...
initializeFlashToast();
