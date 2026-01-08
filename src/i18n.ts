import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import lt from "./locales/lt.json"
import en from "./locales/en.json"

const getLocalStorageItem = (key: string): string | null => {
    if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem(key);
    }
    return null;
};

const setLocalStorageItem = (key: string, value: string): void => {
    if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(key, value);
    }
};

const resources = {
    en: {
        translation: {...en},
    },
    lt: {
        translation: {...lt}
    }
};

i18n
    .use(LanguageDetector) // Automatically detects user language
    .use(initReactI18next) // Passes i18n down to react-i18next
    .init({
        lng: getLocalStorageItem('i18nextLng') || 'lt',
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false // React already escapes values
        }
    });

i18n.on('languageChanged', (lng) => {
    setLocalStorageItem('i18nextLng', lng);
})

export default i18n;
