import {type ChangeEvent, forwardRef} from 'react';
import formatIban from "../../../utils/formatIban.ts";

type IbanFormatterProps = {
    onChange: (event: { target: { name: string; value: string } }) => void;
    name: string;
    value?: string;
}

export const IbanFormatter = forwardRef<HTMLInputElement, IbanFormatterProps>(
    (props, ref) => {
        const {onChange, name, value = '', ...other} = props;

        const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
            const input = e.target;
            const rawValue = input.value.replace(/\s+/g, '').toUpperCase().substring(0, 34);

            onChange({
                target: {
                    name,
                    value: rawValue,
                },
            });
        };

        const displayValue = formatIban(value);

        return (
            <input
                {...other}
                ref={ref}
                value={displayValue}
                onChange={handleChange}
            />
        );
    }
);
