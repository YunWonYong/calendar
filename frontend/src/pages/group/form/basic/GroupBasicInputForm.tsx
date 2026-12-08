import type { FC } from "react";
import { memo, useMemo } from "react";

import { TextInput } from "@/components/form/TextInput";
import { GROUP_FORM_NAME_INPUT } from "@/domains/group/form";
import useGroupBasicInputForm from "@/hooks/group/form/basic/UseGroupBasicInputForm";
import useLocale from "@/hooks/locale/useLocale";
import { getInvalidErrorMessageByLocale } from "@/lib/validation/errorMessage";
import { isEmpty } from "@/lib/validation/validation";

import styles from "./GroupBasicInputForm.module.css";

import type { GroupCreateBasicNameFormData } from "@/domains/group/create";
import type { GroupFormBasicNameType } from "@/domains/group/form";
import type { LocaleType } from "@/domains/locale/locale";

const GroupBasicInputForm = () => {
    const { fullName, shortName } = useGroupBasicInputForm();
    return (
        <article
            className={ styles.basicFormWrap }
        >
            <div 
                className={ styles.basicFormWrapInner }
            >
                <GroupBasicInputBox 
                    mode="EDIT"
                    formData={ fullName }
                    required={ true }
                />
                <GroupBasicInputBox 
                    mode="EDIT"
                    formData={ shortName }
                    required={ true }
                />
            </div>
        </article>
    );
};

type GroupBasicInputBoxProps = 
    {
        mode: "EDIT",
        formData: GroupFormBasicNameType;
        required?: boolean;
    } |
    {
        mode: "PREVIEW",
        data : GroupCreateBasicNameFormData;
    };

export const GroupBasicInputBox: FC<GroupBasicInputBoxProps> = memo((props) => {
    const { locale } = useLocale();

    if (props.mode === "EDIT") {
        return (
            <InputBox 
                locale={ locale }
                { ...props.formData }
            />
        );
    }

    return (
        <InputBox 
            locale={ locale }
            isPreview={ true }
            errorMessageType={ null }
            onChange={ () => {} }
            min={ 0 }
            max={ 0 }
            { ...props.data }
        />
    );
});

const InputBox: FC<{ locale: LocaleType; isPreview?: boolean; required?: boolean; } & GroupFormBasicNameType> = memo(({ locale, isPreview = false, changeNameType, errorMessageType, onChange, value, min, max, required }) => {
    const localeText = GROUP_FORM_NAME_INPUT[locale][changeNameType];
    const { isError, helerText } = useMemo(() => {
        if (value.length > 0 && errorMessageType !== null) {
            return {
                isError: true,
                helerText: getInvalidErrorMessageByLocale(
                    errorMessageType,
                    locale,
                    {
                        maxLength: max,
                        minLength: min
                    }
                ),
            };
        }

        return {
            isError: false,
            helerText: isEmpty(value)
                ?   localeText.DESCRIPTION
                :   undefined,
        };
    }, [locale, value, errorMessageType, max, min, localeText.DESCRIPTION]);
    
    return (
        <TextInput
            id={ changeNameType }
            value={ value }
            label={ localeText.LABEL }
            placeholder={ isPreview? "": localeText.PLACEHOLDER }
            onChange={ onChange }
            min={ min }
            minLength={ min }
            max={ max }
            maxLength={ max }
            disabled={ isPreview }
            readOnly={ isPreview }
            required={ required }
            isError={ isError }
            helperText={ helerText }
            className={ styles.input }
            isHiddenHelperText={ isPreview }
        />
    );
});

export default GroupBasicInputForm;