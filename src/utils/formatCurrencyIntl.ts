import type {SupportedLocales} from "../types";

export default function formatCurrencyIntl(amount: number, locale: SupportedLocales = 'en-GB', currency = 'EUR') {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
    }).format(amount);
};
