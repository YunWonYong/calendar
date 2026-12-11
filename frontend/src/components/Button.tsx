import type { FC } from "react";

import { trackClickAndPreventDefault } from "@/analytics/button";
import { consoleLogger } from "@/analytics/logger/console";
import { BUTTON_COLOR, BUTTON_SIZE, BUTTON_TEXT, BUTTON_TEXT_TYPE } from "@/domains/button/buttonType";
import useLocale from "@/hooks/locale/useLocale";

import styles from "./Button.module.css";

import type { ButtonProps, ButtonSize, ButtonTextType } from "@/domains/button/buttonType";

const Button: FC<ButtonProps> = (props) => {
    const { eventName, title, children, disabled = false, isBarButtonType = false, ...r } = props;
    const { size = BUTTON_SIZE.SMALL, color = BUTTON_COLOR.DEFAULT, className = "", ...restProps } = r;
    return (
        <button
            { ...restProps }
            disabled={ disabled }
            onClick={(event) => {
                if (disabled) {
                    return;
                }

                trackClickAndPreventDefault(
                    event,
                    eventName,
                    props.onClick
                )
            }}
            className={ `${styles.btn} ${styles[size]} ${styles[color]} ${isBarButtonType? styles.bar: ""} ${className}` }
            data-title-type={ typeof title }
        >
            {
                title 
                    ?   <span>
                            {
                                title
                            }
                        </span>
                    :   children
            }
        </button>
    );
};

type ActionButtonProps = {
    eventName: string;
    onClick: () => void | Promise<void>;
    size?: ButtonSize
    isBarButtonType?: boolean;
    buttonTextClassName?: string;
};

export const OpenButton: FC<ActionButtonProps> = (props) => {
    return (
        <LocaleTextButton
            { ...props }
            color={ BUTTON_COLOR.BLUE }
            buttonTextType={ BUTTON_TEXT_TYPE.OPEN }
        />
    );
};

export const CloseButton: FC<ActionButtonProps> = (props) => {
    return (
        <LocaleTextButton
            { ...props }
            color={ BUTTON_COLOR.RED }
            buttonTextType={ BUTTON_TEXT_TYPE.CLOSE }
        />
    );
};

export const CancelButton: FC<ActionButtonProps> = (props) => {
    return (
        <LocaleTextButton
            { ...props }
            color={ BUTTON_COLOR.RED }
            buttonTextType={ BUTTON_TEXT_TYPE.CANCEL }
        />
    );
};

export const ModifyButton: FC<ActionButtonProps> = (props) => {
    return (
        <LocaleTextButton
            { ...props }
            color={ BUTTON_COLOR.GREEN }
            buttonTextType={ BUTTON_TEXT_TYPE.MODIFY }
        />
    );
};

export const SubmitButton: FC<ActionButtonProps> = (props) => {
    return (
        <LocaleTextButton
            { ...props }
            color={ BUTTON_COLOR.GREEN }
            buttonTextType={ BUTTON_TEXT_TYPE.SUBMIT }
        />
    );
};

export const ConfirmButton: FC<ActionButtonProps> = (props) => {
    return (
        <LocaleTextButton
            { ...props }
            color={ BUTTON_COLOR.GREEN }
            buttonTextType={ BUTTON_TEXT_TYPE.CONFIRM }
        />
    );
};

type LocaleTextButtonProps = {
    buttonTextType: ButtonTextType;
    buttonTextClassName?: string;
} & ButtonProps;

const LocaleTextButton: FC<LocaleTextButtonProps> = (props) => {
    const { buttonTextType, buttonTextClassName = "", ...buttonProps } = props;
    const { locale } = useLocale();
    consoleLogger.debug("LocaleTextButton locale: ", locale, ", buttonTextType: ", props.buttonTextType);
    return (
        <Button
            { ...buttonProps }
        >
            <span
                className={ buttonTextClassName }
            >
                { BUTTON_TEXT[locale][buttonTextType] } 
            </span>
        </Button>
    );
};

export default Button;