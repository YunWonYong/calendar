import type { FC, InputHTMLAttributes } from "react";

import styles from "./TextInput.module.css";

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
    id: string;
    label?: string;
    helperText?: string;
    isError?: boolean;
    labelClassName?: string;
    containerClassName?: string;
    helperTextClassName?: string;
    isHiddenHelperText?: boolean;
};

export const TextInput: FC<TextInputProps> = (props) => {
    const { 
        id, label, helperText, 
        isError = false, required = false, isHiddenHelperText = false,
        labelClassName = "", containerClassName = "", helperTextClassName = "", className = "",
        ...restProps 
    } = props;

    const containerClass = `${styles.container} ${containerClassName}`;
    const labelClass = `${styles.label} ${labelClassName}`;
    const inputClass = `${styles.input} ${className}`;
    const helperTextClass = `${styles.helper} ${helperTextClassName}`;
    return (
        <div
            className={ containerClass }
        >
            {
                label &&
                    <div>
                        <label
                            className={ labelClass }
                            htmlFor={ id }
                        >
                            {
                                label
                            }
                        </label>
                    </div>
            }
            <input
                id={ id }
                { ...restProps }
                className={ inputClass }
                required={ required }
                data-is-error={ isError }
            />
            {
                !isHiddenHelperText &&
                    <span
                        className={ helperTextClass }
                        data-is-error={ isError }
                    >
                        {
                            helperText
                        }
                    </span>
            }
        </div>
    );
};