import {Button, CircularProgress, type ButtonProps} from "@mui/material";
import {type Control, useFormState} from "react-hook-form";
import type {ButtonHTMLAttributes} from "react";

type SubmitButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    control: Control<any, any>,
    label: string,
} & ButtonProps;

export default function MuiSubmitButton(props: SubmitButtonProps) {
    const {label, control, variant = "contained", color = "primary", ...rest} = props;
    const {isSubmitting} = useFormState({control});

    console.log(rest);

    return (
        <>
            <Button
                type="submit"
                variant={variant}
                color={color}
                disabled={isSubmitting}
                { ...rest }
            >
                {!isSubmitting && <CircularProgress color="inherit" size={20} sx={{marginRight: 1}}/>}
                {label}
            </Button>
        </>
    )
}
