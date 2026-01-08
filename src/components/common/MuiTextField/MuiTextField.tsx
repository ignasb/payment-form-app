import {CircularProgress, InputAdornment, TextField, type TextFieldProps} from "@mui/material";
import {type Control, Controller, type RegisterOptions, useFormState} from "react-hook-form";

type MuiTextFieldProps = {
    // might be not required
    variant?: "standard" | "outlined" | "filled",
    label?: string,
} & Omit<TextFieldProps, 'variant' | 'name'> & {
    name: string;
    control: Control<any>,
    rules?: Pick<RegisterOptions<any, string>, "required" | "minLength" | "maxLength" | "min" | "max" | "validate" | "pattern">;
    shouldUnregister?: boolean;
}

export default function MuiTextField(props: MuiTextFieldProps) {
    const {
        name,
        control,
        defaultValue,
        rules,
        shouldUnregister,
        disabled,
        variant = "outlined",
        label,
        ...rest
    } = props;

    const { validatingFields } = useFormState({ control, name });
    const isLoading = !!validatingFields[name];

    return <Controller
        name={name}
        control={control}
        rules={rules}
        defaultValue={defaultValue}
        shouldUnregister={shouldUnregister}
        disabled={disabled}
        render={({field, fieldState: {invalid, error}}) => (
            <TextField
                variant={variant}
                inputRef={field.ref}
                placeholder={label}
                label={label}
                {...field}
                error={invalid}
                helperText={error?.message}
                {...rest}
                slotProps={{
                    ...rest.slotProps,
                    input: {
                        ...rest.slotProps?.input,
                        endAdornment: (
                            <>
                                {isLoading ? (
                                    <InputAdornment position="end">
                                        <CircularProgress color="inherit" size={20} />
                                    </InputAdornment>
                                ) : null}
                            </>
                        ),
                    },
                }}
            />
        )}
    />;
}
