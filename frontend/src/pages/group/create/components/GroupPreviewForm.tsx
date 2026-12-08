import type { FC } from "react";
import { useEffect, useState } from "react";

import Container from "@/components/Container";
import GroupEmblem from "@/components/group/GroupEmblem";
import { GROUP_EMBLEM_TYPE, GROUP_FORM_MODE } from "@/domains/group/form";
import useGroupCreateForm from "@/hooks/group/create/UseGroupCreateForm";

import { GroupBasicInputBox } from "../../form/basic/GroupBasicInputForm";
import { GroupBasicPlanIdRadioButtonForm, GroupBasicVisibilityRadioButtonForm } from "../../form/basic/GroupBasicRadioForm";

import type { GroupCreateBasicFormData, GroupCreateEmblemFormData } from "@/domains/group/create";

import styles from "./GroupPreviewForm.module.css";

const GroupPreviewForm = () => {
    const { formData } = useGroupCreateForm();
    return (
        <Container
            className={ styles.wrap }
        >
            <GroupBasicPreviewForm 
                formData={ formData.BASIC }
            />
            <GroupEmblemPreviewForm 
                formData={ formData.EMBLEM }
                groupName={ formData.BASIC.fullName.value }
            />
        </Container>
    );
};

const GroupBasicPreviewForm: FC<{ formData: GroupCreateBasicFormData; }> = ({ formData }) => {
    return (
        <section>
            <header
                className={ styles.header }
            >
                <h3>
                    기본 정보
                </h3>
            </header>
            <article
                className={ styles.article }
            >
                <GroupBasicInputBox
                    mode={ GROUP_FORM_MODE.PREVIEW }
                    data={ formData.fullName }
                />
                <GroupBasicInputBox
                    mode={ GROUP_FORM_MODE.PREVIEW }
                    data={ formData.shortName }
                />
            </article>
            <article
                className={ styles.article }
            >
                <GroupBasicPlanIdRadioButtonForm
                    mode={ GROUP_FORM_MODE.PREVIEW }
                    data={ formData.maxOwnedGroupMemberPlanId }
                />
                <GroupBasicPlanIdRadioButtonForm
                    mode={ GROUP_FORM_MODE.PREVIEW }
                    data={ formData.maxSubLeaderPlanId }
                />
                <GroupBasicVisibilityRadioButtonForm
                    mode={ GROUP_FORM_MODE.PREVIEW }
                    data={ formData.visibilityType }
                />
            </article>
        </section>
    );
};

const GroupEmblemPreviewForm: FC<{ formData: GroupCreateEmblemFormData; groupName: string; }> = ({ groupName, formData }) => {
    return (
        <section
        >
            <header
                className={ styles.header }
            >
                <h3>
                    엠블럼 정보
                </h3>
            </header>
            <article
                className={ styles.article }
            >
                <div
                    className={ styles.emblemPreviewWrap }
                >
                    {
                        formData.type === GROUP_EMBLEM_TYPE.NORMAL
                            ?   <GroupEmblem 
                                    type={ GROUP_EMBLEM_TYPE.NORMAL }
                                    id={ formData.id }
                                    containerClassName={ styles.emblemImageContainer }
                                    size={ 256 }
                                />
                            :   <GroupCustomEmblemPreviewForm 
                                    file={ formData.file }
                                    groupName={ groupName }
                                />
                    }
                </div>
            </article>
        </section>
    );
};

const GroupCustomEmblemPreviewForm = ({ file, groupName }: { file: File; groupName: string; }) => {
    const [url, setUrl] = useState<string>("");
    useEffect(() => {
        const url = URL.createObjectURL(file);
        setUrl(url);
        return () => {
            URL.revokeObjectURL(url);
            setUrl("");
        };
    }, [file]);
    return (
        <GroupEmblem 
            type={ GROUP_EMBLEM_TYPE.CUSTOM }
            url={ url }
            alt={ `${groupName} preview emblem image` }
            containerClassName={ styles.emblemImageContainer }
            imageClassName={ styles.emblemCustomImage }
        />
    );
};

export default GroupPreviewForm;