import type { FC } from "react";

import styles from "./RadioButton.module.css";

export interface RadioButtonProps {
    id: string;
    name: string;
    value: string;
    checked: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    label?: React.ReactNode;

    containerClassName?: string;
    labelClassName?: string;
    className?: string;

    onChange?: (value: string) => void;
};

export const RadioButton: FC<RadioButtonProps> = (props) => {
    const { 
        id, name, value, checked, 
        disabled = false, readOnly = false, 
        label, 
        containerClassName = "", labelClassName = "", className = "", 
        onChange, 
    } = props;

    const labelClass = `${styles.label} ${labelClassName}`;
    const containerClass = `${styles.container} ${containerClassName}`;
    const inputClass = `${styles.radio} ${className}`;
    return (
        <div
            className={ containerClass }
        >
            {
                label && (
                    <label
                        htmlFor={ id }
                        className={ labelClass }
                    >
                        { label }
                    </label>
                )
            }
            <input
                id={ id }
                name={ name }
                type="radio"
                value={ value }
                checked={ checked }
                disabled={ disabled }
                onClick={(event) => {
                    if (disabled || readOnly) {
                        event.preventDefault();
                    }
                }}
                onChange={(event) => {
                    console.log(event.target.value);

                    if ((disabled || readOnly) || !onChange) {
                        event.preventDefault();
                        return;
                    }

                    onChange(event.target.value);
                }}
                readOnly={ readOnly }
                aria-readonly={ readOnly }
                className={ inputClass }
            />
        </div>
    );
};