import { Visibility, VisibilityOff } from "@mui/icons-material";
import { FormControl, FormHelperText, IconButton, InputAdornment, InputLabel, OutlinedInput, OutlinedInputProps, TextField, TextFieldProps } from "@mui/material";
import { useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type FormInputProps<T extends FieldValues> = {
    name: Path<T>;
    control: Control<T>;
    props?: OutlinedInputProps;
}

export const PasswordInput = <T extends FieldValues>({ name, control, props }: FormInputProps<T>) => {
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    return (
        <Controller
            name={name}
            control={control}
            rules={{ required: true }}
            render={({ field, fieldState }) => (
                <FormControl error={!!fieldState.error}>
                    <InputLabel htmlFor="password">Password</InputLabel>
                    <OutlinedInput
                        {...props}
                        {...field}
                        type={showPassword ? 'text' : 'password'}
                        endAdornment={
                            <InputAdornment position="end">
                                <IconButton
                                    aria-label={
                                        showPassword ? 'hide the password' : 'display the password'
                                    }
                                    onClick={handleClickShowPassword}
                                    onMouseDown={handleMouseDownPassword}
                                    onMouseUp={handleMouseUpPassword}
                                    edge="end"
                                >
                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                            </InputAdornment>
                        }
                        label="Password"
                    />
                </FormControl>
            )}
        />
    )
}

export const EmailInput = <T extends FieldValues>({ name, control, props }: FormInputProps<T>) => {
    return (
        <Controller
            name={name}
            control={control}
            rules={{ required: true }}
            render={({ field, fieldState }) => (
                <FormControl error={!!fieldState.error}>
                    <InputLabel htmlFor="email">Email</InputLabel>
                    <OutlinedInput {...props} {...field} label="Email" />
                    {fieldState.error && (
                        <FormHelperText>This field is required</FormHelperText>
                    )}
                </FormControl>
            )}
        />
    )
}


type TextareaInputProps<T extends FieldValues> = {
    name: Path<T>;
    control: Control<T>;
    label?: string;
    textFieldProps?: TextFieldProps;
}

export const TextareaInput = <T extends FieldValues>({ name, control, label, textFieldProps }: TextareaInputProps<T>) => {
    return (
        <Controller
            name={name}
            control={control}
            rules={{ required: true }}
            render={({ field, fieldState }) => (
                <FormControl error={!!fieldState.error}>
                    <TextField label={label} {...textFieldProps} {...field} multiline rows={3} />
                </FormControl>
            )}
        />
    )
}