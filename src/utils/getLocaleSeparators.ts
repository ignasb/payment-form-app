/**
 * Detects the thousands and decimal separators for a given locale.
 * Examples:
 * - 'en-US': { thousandSeparator: ',', decimalSeparator: '.' }
 * - 'lt-LT': { thousandSeparator: ' ', decimalSeparator: ',' }
 * - 'de-DE': { thousandSeparator: '.', decimalSeparator: ',' }
 */
export const getLocaleSeparators = (locale: string = 'en-GB') => {
    // Use a number large enough to trigger the thousands separator
    const number = 1111.1;
    const formatter = new Intl.NumberFormat(locale);
    const parts = formatter.formatToParts(number);

    // Extract separators from the parts array
    const thousandSeparator = parts.find((p) => p.type === 'group')?.value || '';
    const decimalSeparator = parts.find((p) => p.type === 'decimal')?.value || '.';

    return {
        // Some locales (like lt-LT or fr-FR) use a non-breaking space (char code 160)
        // react-number-format handles strings, but we ensure it's captured
        thousandSeparator,
        decimalSeparator,
    };
};
