import { trackClickAndPreventDefault } from "@/analytics/button";
import { THEME_TYPES } from "@/domains/theme/themeTypes";
import useTheme from "@/hooks/theme/UseTheme";
import { FC, memo, useEffect, useMemo, useRef, useState } from "react";
import Container from "../Container";

type SelectBoxOptionValue = number | string;

export type SelectBoxOption = {
    label: string;
    value: SelectBoxOptionValue;
};

export type SelectBoxProps = {
    id: string;
    eventSource: string;
    value: SelectBoxOptionValue;
    options: SelectBoxOption[];
    onSelect: (_: SelectBoxOptionValue) => void;
    disabled?: boolean;
    wrapClassName?: string;
    containerClassName?: string;
    optionClassName?: string;
};

const SelectBox = memo((props: SelectBoxProps) => {
    const { id, onSelect, eventSource } = props;
    const { disabled = false, containerClassName = "", optionClassName = "", wrapClassName = "" } = props;
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const wrapRef = useRef<HTMLDivElement>(null);
    const { selectedValueLabel, selectableValues } = useMemo(() => {
        const selectableValues: SelectBoxOption[] = [];
        let selectedValueLabel: string = "";
        let i = 0;
        const len = props.options.length;
        while (i < len) {
            const option = props.options[i++];
            if (option.value === props.value)  {
                selectedValueLabel = option.label;
                continue;
            }

            selectableValues.push(option);
        }
        return {
            selectedValueLabel,
            selectableValues
        };
    }, [props.value, props.options]);

    useEffect(() => {
        if (disabled) {
            setIsOpen(false);
            return;
        }

        if (!isOpen) {
            return;
        }
        
        const handlePointerDown = (event: PointerEvent) => {
            if (
                wrapRef.current &&
                !wrapRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [disabled, isOpen]);

    const containerId = `${id}-options`;
    const handleSelect = (value: SelectBoxOptionValue) => {
        if (disabled) {
            return;
        }
        onSelect(value);
        setIsOpen(false);
    };
    return (
        <div
            id={ id }
            ref={ wrapRef }
            className={ wrapClassName }
            data-is-disabled={ disabled }
        >
            <div
                role="button"
                tabIndex={ disabled ? -1 : 0 }
                aria-expanded={ isOpen }
                aria-controls={ containerId }
                aria-disabled={ disabled }
                onClick={(event) => {
                    if (isOpen || disabled) {
                        return;
                    }

                    trackClickAndPreventDefault(
                        event,
                        `${eventSource}_SELECT_BOX`,
                        () => setIsOpen(true)
                    );
                }}
            >
                <Label 
                    label={ selectedValueLabel }
                    selected={ true }
                    disabled={ disabled }
                />
                {
                    !disabled &&
                        <ArrowIcon 
                            isOpen={ isOpen }
                        />
                }
            </div>
            {
                !disabled && isOpen &&
                    <Container
                        id={ containerId }
                        className={ containerClassName }
                        role="listbox"
                    >
                        {
                            selectableValues.map(option => {
                                const { label, value } = option;
                                if (value === props.value) {
                                    return;
                                }
                                return (
                                    <Option 
                                        key={ `${label}_${value}` }
                                        label={ label }
                                        onSelect={ () => handleSelect(value) }
                                        optionClassName={ optionClassName }
                                        selected={ false }
                                    />
                                );
                            })
                        }
                    </Container>
            }
        </div>
    );
});

type OptionProps = {
    onSelect: () => void;
    label: string;
    optionClassName: string;
    selected: boolean;
};

const Option = memo(({ label, onSelect, optionClassName, selected }: OptionProps) => {
    return (
        <div
            onClick={ onSelect }
            className={ optionClassName }
            role="option"
            aria-selected={ selected }
        >
            <Label 
                label={ label }
            />
        </div>
    );
});

const Label = ({ label, selected = false, disabled = false }: { label: string; selected?: boolean; disabled?: boolean; }) => {
    return (
        <span
            data-is-selected={ selected }
            data-is-disabled={ disabled }
        >
            {
                label
            }
        </span>
    );
};


const ArrowIcon: FC<{ isOpen: boolean; }> = ({ isOpen }) => {
    const { theme } = useTheme();
    const icon = 
        isOpen
            ?   theme === THEME_TYPES.DARK 
                    ?   "△"
                    :   "▽"
            :   theme === THEME_TYPES.LIGHT
                    ?   "▲"
                    :   "▼"
    return (
        <span>
            {
                icon
            }
        </span>
    );
};
export default SelectBox;