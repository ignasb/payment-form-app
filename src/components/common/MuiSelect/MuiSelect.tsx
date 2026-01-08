import {FormControl, FormHelperText, InputLabel, MenuItem, Select, type SelectProps,} from '@mui/material';
import {type Control, type FieldValues, type Path, type RegisterOptions, useController} from 'react-hook-form';

export interface SelectOption {
    label: string;
    value: string | number;
}

export interface MuiSelectProps<T extends FieldValues> extends Omit<SelectProps, 'name'> {
    name: Path<T>;
    control: Control<T>;
    label: string;
    options: SelectOption[];
    rules?: RegisterOptions<T>;
    defaultValue?: string | number;
}

function MuiSelect<T extends FieldValues>(props: MuiSelectProps<T>) {
    const {
        name,
        control,
        label,
        options,
        rules,
        defaultValue = '',
        ...selectProps
    } = props;

    const {
        field,
        fieldState: {error},
    } = useController({
        name,
        control,
        rules,
        defaultValue: defaultValue as any,
    });

    return (
        <FormControl fullWidth error={!!error}>
            <InputLabel id={`${name}-label`}>{label}</InputLabel>
            <Select
                {...field}
                {...selectProps}
                labelId={`${name}-label`}
                id={name}
                label={label}
            >
                {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
            {error && <FormHelperText>{error.message}</FormHelperText>}
        </FormControl>
    );
}

export default MuiSelect;
