import i18n from "i18next";
import {z} from 'zod';
import {validateIbanApi} from "../../utils/ibanValidation.ts";
import formatCurrencyIntl from "../../utils/formatCurrencyIntl.ts";
import {localesMap} from "../../utils/localesMap.ts";
import type {Language} from "../../types";

export const getPaymentSchema = (accounts: { balance: number, iban: string, id: string }[]) => z.object({
    payerAccount: z.string()
        .min(1, i18n.t('paymentForm.errors.required')),
    payeeAccount: z
        .string()
        .min(15, i18n.t('paymentForm.errors.invalidIban')) // min. length 15 (norway for example)
        .max(34, i18n.t('paymentForm.errors.maxLength')) // max. length 34 (ISO standard for example)
        .transform((val) => val.replace(/\s+/g, '').toUpperCase())
        .superRefine(async (val, ctx) => {
            // Basic ISO 13616 structure regex
            const generalRegex = /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/;

            if (!generalRegex.test(val)) {
                ctx.addIssue({
                    code: "custom",
                    message: i18n.t('paymentForm.errors.invalidIban'),
                    fatal: true,
                });

                return z.NEVER;
            }

            const isIBANValidAsync = await validateIbanApi(val);

            if (!isIBANValidAsync) {
                ctx.addIssue({
                    code: "custom",
                    message: i18n.t('paymentForm.errors.invalidIban')
                })
            }
        })
        .refine(async (val: string) => await validateIbanApi(val), {
            message: "Invalid IBAN",
        }),
    payeeName: z
        .string()
        .min(2, 'Payee name must be at least 2 characters')
        .max(100, 'Payee name must not exceed 100 characters'),
    paymentPurpose: z
        .string()
        .min(3, 'Payment purpose must be at least 3 characters')
        .max(500, 'Payment purpose must not exceed 500 characters'),
    paymentAmount: z.coerce
        .number({invalid_type_error: i18n.t('paymentForm.errors.invalidAmount')})
        .min(0.01, i18n.t('paymentForm.errors.minAmount'))
}).superRefine(({payerAccount, paymentAmount}, ctx) => {
    const currentLocale = localesMap.get(i18n.language as Language);
    const selectedAccount = accounts.find(({iban}) => iban === payerAccount);

    if (selectedAccount && paymentAmount > selectedAccount.balance) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: i18n.t('paymentForm.errors.insufficientFunds', {
                max: formatCurrencyIntl(selectedAccount.balance, currentLocale),
            }),
            path: ['paymentAmount'], // Attach the error to the paymentAmount field
        });
    }
});

export type PaymentFormData = z.infer<ReturnType<typeof getPaymentSchema>>;
