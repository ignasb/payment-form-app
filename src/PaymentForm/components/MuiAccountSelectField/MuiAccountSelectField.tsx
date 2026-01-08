import {Autocomplete, Box, FormControl, TextField, Typography} from "@mui/material";
import {type Control, Controller, useFormState, type UseFormTrigger} from "react-hook-form";
import formatCurrencyIntl from "../../../utils/formatCurrencyIntl.ts";
import {localesMap} from "../../../utils/localesMap.ts";
import type {Language} from "../../../types";
import formatIban from "../../../utils/formatIban.ts";
import type {PaymentFormData} from "../../schema/paymentFormSchema.ts";

type PayerAccount = {
    iban: string;
    balance: number;
    id: string;
}

type MuiAccountSelectFieldProps = {
    name: string;
    label: string;
    control: Control<any>;
    selectOptions: PayerAccount[];
    language: Language;
    validationTrigger: UseFormTrigger<PaymentFormData>
}

export default function MuiAccountSelectField(props: MuiAccountSelectFieldProps) {
    const {
        name,
        control,
        label,
        selectOptions,
        language,
        validationTrigger,
        ...rest
    } = props;

    const currentLocale = localesMap.get(language) ?? 'en-GB';
    const { isSubmitted } = useFormState({control, name});

    return (
        <Controller
            name="payerAccount"
            control={control}
            render={({field: {onChange, value, ...field}, fieldState: {error}}) => (
                <FormControl fullWidth margin="normal" error={!!error?.message}>
                    <Autocomplete
                        {...field}
                        options={selectOptions}
                        value={selectOptions.find(({iban}) => iban === value) || null}
                        onChange={(_, newValue) => {
                            onChange(newValue?.iban || '');
                            isSubmitted && validationTrigger(['paymentAmount']);
                        }}
                        filterOptions={(options, state) => {
                            // Sanitize the user's input (remove spaces)
                            const query = state.inputValue.replace(/\s/g, '').toUpperCase();

                            return options.filter((option) =>
                                // Check if the raw IBAN contains the sanitized query
                                option.iban.replace(/\s/g, '').toUpperCase().includes(query)
                            );
                        }}
                        getOptionLabel={({iban}) => formatIban(iban)}
                        isOptionEqualToValue={({iban: optionIban}, {iban: valueIban}) => optionIban === valueIban}
                        renderOption={(props, {id, iban, balance}) => (
                            <li {...props} key={id}>
                                <Box>
                                    <Typography fontWeight="bold">
                                        {formatIban(iban)}
                                    </Typography>
                                    <Typography color={balance > 0 ? 'success.main' : 'error.main'}>
                                        {formatCurrencyIntl(balance, currentLocale)}
                                    </Typography>
                                </Box>
                            </li>
                        )}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label={label}
                                error={!!error?.message}
                                helperText={error?.message}
                            />
                        )}
                        {...rest}
                    />
                </FormControl>
            )}
        />
    )
}
