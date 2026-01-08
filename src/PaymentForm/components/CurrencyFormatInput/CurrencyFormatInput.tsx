import type {NumericFormatProps} from 'react-number-format';
import {NumericFormat} from 'react-number-format';
import {getLocaleSeparators} from '../../../utils/getLocaleSeparators.ts';
import {forwardRef} from "react";

type CurrencyFormatInputProps = {
    onChange: (event: { target: { name: string; value: string } }) => void;
    name: string;
    locale: string;
} & Omit<NumericFormatProps, 'onChange'>;

export const CurrencyFormatInput = forwardRef<HTMLInputElement, CurrencyFormatInputProps>(
    function CurrencyFormatInput(props, ref) {
        const {onChange, name, locale, ...other} = props;
        const {thousandSeparator, decimalSeparator} = getLocaleSeparators(locale);

        return (
            <NumericFormat
                {...other}
                getInputRef={ref}
                onValueChange={(values) => {
                    onChange({
                        target: {
                            name: name,
                            value: values.value, // Passes the raw numeric string to React Hook Form
                        },
                    });
                }}
                thousandSeparator={thousandSeparator}
                decimalSeparator={decimalSeparator}
                valueIsNumericString
            />
        );
    }
);
