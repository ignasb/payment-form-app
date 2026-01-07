import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import {Box, Container, Paper, Typography,} from '@mui/material';
import MuiAccountSelectField from "../components/MuiAccountSelectField.tsx";
import MuiTextField from "../components/MuiTextField.tsx";
import MuiSubmitButton from "../components/MuiSubmitButton.tsx";
import {Trans, useTranslation} from "react-i18next";
import LanguageSelect from "../components/LanguageSelect.tsx";
import payerAccounts from "../const/payerAccounts.ts";

const paymentSchema = z.object({
    payerAccount: z.string().min(1, 'Payer account is required'),
    payeeAccount: z
        .string()
        .min(10, 'Payee account must be at least 10 characters')
        .max(34, 'Payee account must not exceed 34 characters'),
    payeeName: z
        .string()
        .min(2, 'Payee name must be at least 2 characters')
        .max(100, 'Payee name must not exceed 100 characters'),
    paymentPurpose: z
        .string()
        .min(3, 'Payment purpose must be at least 3 characters')
        .max(500, 'Payment purpose must not exceed 500 characters'),
    paymentAmount: z
        .number({invalid_type_error: 'Payment amount must be a number'})
        .positive('Payment amount must be positive')
        .max(1000000, 'Payment amount must not exceed 1,000,000'),
});

type PaymentFormData = z.infer<typeof paymentSchema>;

export default function PaymentForm() {
    const {t, i18n} = useTranslation();
    const currentLanguage = i18n.language;

    const {
        control,
        handleSubmit,
    } = useForm<PaymentFormData>({
        resolver: zodResolver(paymentSchema),
        defaultValues: {
            payerAccount: '',
            payeeAccount: '',
            payeeName: '',
            paymentPurpose: '',
            paymentAmount: undefined,
        },
    });

    const onSubmit = (data: PaymentFormData) => {
        console.log('Form submitted:', data);
        alert('Payment submitted successfully!');
    };

    return (
        <Container maxWidth="sm" sx={{mt: 4}}>
            <Paper elevation={3} sx={{p: 4}}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <Typography variant="h4" component="h1" gutterBottom>
                        <Trans>paymentForm.title</Trans>
                    </Typography>
                    <LanguageSelect/>
                </Box>

                <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
                    <MuiAccountSelectField
                        name="payerAccount"
                        label={t('paymentForm.payerAccount')}
                        control={control}
                        selectOptions={payerAccounts}
                        language={currentLanguage}
                    />
                    <MuiTextField
                        name="payeeAccount"
                        label={t('paymentForm.payeeAccount')}
                        control={control}
                        fullWidth={true}
                        margin="normal"
                    />
                    <MuiTextField
                        name="payeeName"
                        label={t('paymentForm.payeeName')}
                        control={control}
                        fullWidth={true}
                        margin="normal"
                    />
                    <MuiTextField
                        name="paymentPurpose"
                        label={t('paymentForm.paymentPurpose')}
                        control={control}
                        fullWidth={true}
                        margin="normal"
                        multiline
                        rows={3}
                        slotProps={{
                            htmlInput: {
                                step: '0.01',
                            },
                        }}
                    />
                    <MuiTextField
                        name="paymentAmount"
                        type="number"
                        label={t('paymentForm.paymentAmount')}
                        control={control}
                        fullWidth={true}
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
