import i18n from "i18next";
import {z} from 'zod';
import {validateIbanApi} from "../../utils/ibanValidation.ts";
import formatCurrencyIntl from "../../utils/formatCurrencyIntl.ts";
import {localesMap} from "../../utils/localesMap.ts";
import type {Language} from "../../types";
import type {$ZodSuperRefineIssue} from "zod/v4/core";

// Simple cache to store results of previous IBAN validations
const ibanCache = new Map<string, boolean>();

export const getPaymentSchema = (accounts: { balance: number, iban: string, id: string }[]) => z.object({
    payerAccount: z.string()
        .min(1, i18n.t('paymentForm.errors.required')),
    payeeName: z
        .string()
        .min(1, i18n.t('paymentForm.errors.payeeNameField.minLength'))
        .max(70, i18n.t('paymentForm.errors.payeeNameField.maxLength', {
            count: 70
        })),
    payeeAccount: z
        .string()
        .min(15, i18n.t('paymentForm.errors.invalidIBAN')) // min. length 15 (norway for example)
        .max(34, i18n.t('paymentForm.errors.maxLength')) // max. length 34 (ISO standard for example)
        .transform((val) => val.replace(/\s+/g, '').toUpperCase()),
    paymentPurpose: z
        .string()
        .min(3, i18n.t('paymentForm.errors.paymentPurposeField.minLength', {
            count: 3
        }))
        .max(135, i18n.t('paymentForm.errors.paymentPurposeField.maxLength', {
            count: 3
        })),
    paymentAmount: z.coerce
        .number()
        .min(0.01, i18n.t('paymentForm.errors.paymentAmountField.minAmount', {
            minAmount: formatCurrencyIntl(0.01)
        })) as any
}).superRefine(async ({payerAccount, paymentAmount, payeeAccount}, ctx) => {
    const currentLocale = localesMap.get(i18n.language as Language);
    const selectedAccount = accounts.find(({iban}) => iban === payerAccount);

    if (payerAccount === payeeAccount) {
        ctx.addIssue({
            code: "custom",
            message: i18n.t('paymentForm.errors.samePayerAndPayeeAccount'),
            path: ['payeeAccount'],
        })
        return z.NEVER;
    }

    if (selectedAccount && paymentAmount > selectedAccount.balance) {
        ctx.addIssue({
            code: "custom",
            message: i18n.t('paymentForm.errors.paymentAmountField.insufficientFunds', {
                maxAmount: formatCurrencyIntl(selectedAccount.balance, currentLocale),
            }),
            path: ['paymentAmount'],
        });
        return z.NEVER;
    }

    const validateIBANIssue = {
        code: "custom",
        message: i18n.t('paymentForm.errors.invalidIBAN'),
        fatal: true,
        path: ['payeeAccount'],
    } as $ZodSuperRefineIssue;

    if ((ibanCache.has(payeeAccount) && ibanCache.get(payeeAccount) === false) || ibanCache.has(payeeAccount) === false) {
        // Basic ISO 13616 structure regex
        const generalRegex = /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/;

        if (!generalRegex.test(payeeAccount)) {
            ctx.addIssue(validateIBANIssue);
            ibanCache.set(payeeAccount, false);
            return z.NEVER;
        }

        const isIBANValid = await validateIbanApi(payeeAccount);

        if (!isIBANValid) {
            ctx.addIssue(validateIBANIssue);
            ibanCache.set(payeeAccount, false);
            return z.NEVER
        }

        ibanCache.set(payeeAccount, true);
    }
});


export type PaymentFormData = Omit<z.infer<ReturnType<typeof getPaymentSchema>>, 'paymentAmount'> & {
    paymentAmount: string;
};
