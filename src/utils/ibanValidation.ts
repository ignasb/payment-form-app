const IBAN_VALIDATION_API_URL = import.meta.env.VITE_IBAN_VALIDATION_URL;

export const validateIbanApi = async (iban: string): Promise<boolean> => {
    try {
        const response = await fetch(`${IBAN_VALIDATION_API_URL}${iban}`);
        if (!response.ok) return false;
        const result = await response.json();
        return result.valid;
    } catch (error) {
        console.error("Validation API error:", error);
        return false;
    }
};
