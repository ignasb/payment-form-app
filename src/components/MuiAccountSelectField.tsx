import {Box, FormControl, FormHelperText, InputLabel, MenuItem, Select, Typography} from "@mui/material";
import {type Control, Controller} from "react-hook-form";
import type {ReactElement} from "react";
import formatCurrencyIntl from "../utils/formatCurrencyIntl.ts";
import {localesMap} from "../utils/localesMap.ts";
import type {Language} from "../types";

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
    children?: ReactElement;
    language: Language
}

export default function MuiAccountSelectField(props: MuiAccountSelectFieldProps) {
    const {
        name,
        control,
        label,
        selectOptions,
        language,
        ...rest
    } = props;

    const currentLocale = localesMap.get(language) ?? 'en-GB';

    return (
        <Controller
            name="payerAccount"
            control={control}
            render={({field, fieldState: {error}}) => (
                <FormControl fullWidth margin="normal" error={!!error?.message}>
                    <InputLabel id="payer-account-label">Payer Account</InputLabel>
                    <Select
                        {...field}
                        labelId="payer-account-label"
                        label={label}
                    >
                        {selectOptions?.map((account) => (
                            <MenuItem key={account.id} value={account.iban}>
                                <Box>
                                    <Typography fontWeight="bold">
                                        {account.iban}
                                    </Typography>
                                    <Typography color={account.balance > 0 ? 'success.main' : 'error.main'}>
                                        {formatCurrencyIntl(account.balance, currentLocale)}
                                    </Typography>
                                </Box>
                            </MenuItem>
                        ))}
                    </Select>
                    {error && (
                        <FormHelperText>{error.message}</FormHelperText>
                    )}
                </FormControl>
            )}
        />
    )
}
