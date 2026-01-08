import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {Box, Container, Paper, Typography,} from '@mui/material';
import MuiAccountSelectField from "./components/MuiAccountSelectField/MuiAccountSelectField.tsx";
import MuiTextField from "../components/common/MuiTextField/MuiTextField.tsx";
import MuiSubmitButton from "../components/common/MuiSubmitButton/MuiSubmitButton.tsx";
import {Trans, useTranslation} from "react-i18next";
import LanguageSelect from "../components/common/LanguageSelect/LanguageSelect.tsx";
import payerAccounts from "../const/payerAccounts.ts";
import type {Language} from "../types";
import {IbanFormatter} from "./components/IbanFormatInput/IbanFormatInput.tsx";
import {getPaymentSchema, type PaymentFormData} from "./schema/paymentFormSchema.ts";
import {CurrencyFormatInput} from "./components/CurrencyFormatInput/CurrencyFormatInput.tsx";
import {useEffect} from "react";

export default function PaymentForm() {
    const {t, i18n} = useTranslation();
    const currentLanguage = i18n.language as Language;

    const {
        control,
        handleSubmit,
        trigger,
        formState: {isSubmitted}
    } = useForm<PaymentFormData>({
        reValidateMode: "onBlur",
        resolver: zodResolver(getPaymentSchema(payerAccounts)),
        defaultValues: {
            payerAccount: '',
            payeeAccount: '',
            payeeName: '',
            paymentPurpose: '',
            paymentAmount: '',
        },
    });

    useEffect(() => {
        if (isSubmitted) {
            trigger();
        }
    }, [currentLanguage])

    const onSubmit = async (data: PaymentFormData) => {
        await new Promise((resolve) => setTimeout(resolve, 2500));
        console.log('Form submitted:', data);
    };

    return (
        <Container maxWidth="sm" sx={{my: 4, padding: {xs: 1, sm: 3, md: 4}}}>
            <Paper elevation={3} sx={{p: 4}}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <Typography variant="h4" component="h1" gutterBottom>
                        <Trans>paymentForm.title</Trans>
                    </Typography>
                    <LanguageSelect/>
                </Box>

                <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate autoComplete="off">
                    <MuiAccountSelectField
                        name="payerAccount"
                        label={t('paymentForm.payerAccount')}
                        control={control}
                        selectOptions={payerAccounts}
                        language={currentLanguage}
                        validationTrigger={trigger}
                    />
                    <MuiTextField
                        name="payeeName"
                        label={t('paymentForm.payeeName')}
                        control={control}
                        fullWidth={true}
                        margin="normal"
                    />
                    <MuiTextField
                        name="payeeAccount"
                        label={t('paymentForm.payeeAccount')}
                        control={control}
                        fullWidth={true}
                        margin="normal"
                        slotProps={{
                            input: {
                                inputComponent: IbanFormatter as any,
                            },
                        }}
                    />
                    <MuiTextField
                        name="paymentPurpose"
                        label={t('paymentForm.paymentPurpose')}
                        control={control}
                        fullWidth={true}
                        margin="normal"
                        multiline
                        rows={3}
                    />
                    <MuiTextField
                        name="paymentAmount"
                        label={t('paymentForm.paymentAmount')}
                        control={control}
                        fullWidth={true}
                        margin="normal"
                        slotProps={{
                            input: {
                                inputComponent: CurrencyFormatInput as any,
                                inputProps: {
                                    locale: i18n.language,
                                    prefix: '€ ',
                                    decimalScale: 2,
                                    fixedDecimalScale: true,
                                    allowNegative: false,
                                    isAllowed: (values: { value: string }) => {
                                        const { value } = values;
                                        return value.length <= 14;
                                    },
                                },
                            },
                        }}
                    />
                    <MuiSubmitButton
                        control={control}
                        label={t('paymentForm.submitButton')}
                        sx={{mt: 3}}
                        fullWidth={true}
                    />
                </Box>
            </Paper>
        </Container>
    );
}

