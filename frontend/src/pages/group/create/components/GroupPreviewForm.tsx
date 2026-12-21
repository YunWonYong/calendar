import type { FC } from "react";
import { memo, useEffect, useMemo, useState } from "react";

import Container from "@/components/Container";
import GroupEmblem from "@/components/group/GroupEmblem";
import { GROUP_EMBLEM_TYPE, GROUP_FORM_MODE, GROUP_FORM_TITLE } from "@/domains/group/form";
import { GROUP_MEMBER_MANIPULATION_TYPES, GROUP_MEMBER_TYPE, GROUP_MEMBERS_LIST_HEADER_TEXT } from "@/domains/group/member";
import useGroupCreateForm from "@/hooks/group/create/UseGroupCreateForm";
import useLocale from "@/hooks/locale/useLocale";

import { GroupBasicInputBox } from "../../form/basic/GroupBasicInputForm";
import { GroupBasicPlanIdRadioButtonForm, GroupBasicVisibilityRadioButtonForm } from "../../form/basic/GroupBasicRadioForm";
import { MemberList } from "../../form/members/GroupMembersList";

import styles from "./GroupPreviewForm.module.css";

import type { GroupCreateBasicFormData, GroupCreateEmblemFormData, GroupCreateMembersFormData } from "@/domains/group/create";
import type { GroupMemberFormDataType } from "@/domains/group/form";

type GroupPreviewFormProps<T> = {
    formData: T;
    title: string;
};

const GroupPreviewForm = () => {
    const { locale } = useLocale();
    const { BASIC, EMBLEM, MEMBERS } = GROUP_FORM_TITLE[locale];
    const { formData, setHasReachedLastArticle } = useGroupCreateForm();
    return (
        <Container
            className={ styles.wrap }
            onReachEnd={ setHasReachedLastArticle }
        >
            <GroupBasicPreviewForm 
                title={ BASIC }
                formData={ formData.BASIC }
            />
            <GroupEmblemPreviewForm 
                title={ EMBLEM }
                formData={ formData.EMBLEM }
            />
            <GroupMembersPreviewForm 
                title={ MEMBERS }
                formData={ formData.MEMBERS }
            />
        </Container>
    );
};

const GroupBasicPreviewForm: FC<GroupPreviewFormProps<GroupCreateBasicFormData>> = ({ formData, title }) => {
    return (
        <section>
            <header
                className={ styles.header }
            >
                <h2>
                    {
                        title
                    }
                </h2>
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

const GroupEmblemPreviewForm: FC<GroupPreviewFormProps<GroupCreateEmblemFormData>> = ({ formData, title }) => {
    return (
        <section
        >
            <header
                className={ styles.header }
            >
                <h2>
                    {
                        title
                    }
                </h2>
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
                                />
                    }
                </div>
            </article>
        </section>
    );
};

const GroupCustomEmblemPreviewForm = ({ file }: { file: File; }) => {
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
            alt="preview emblem image"
            containerClassName={ styles.emblemImageContainer }
            imageClassName={ styles.emblemCustomImage }
        />
    );
};

const GroupMembersPreviewForm: FC<GroupPreviewFormProps<GroupCreateMembersFormData>> = memo(({ formData, title }) => {
    const { locale } = useLocale();
    const headerText = GROUP_MEMBERS_LIST_HEADER_TEXT[locale];
    const sortedMembers = useMemo<GroupMemberFormDataType[]>(() => {
        const ascUserIdSortedMembers = formData.sort((prev, next) => {
            return prev.userId < next.userId? 1: 0;
        });

        const orderBook = {
            [GROUP_MEMBER_TYPE.LEADER]: 0,
            [GROUP_MEMBER_TYPE.SUB_LEADER]: 1,
            [GROUP_MEMBER_TYPE.NORMAL]: 2,
        };

        const memberTypeSortedMembers =  ascUserIdSortedMembers.sort((prev, next) => {
            const prevOrderNo = orderBook[prev.type];
            const nextOrderNo = orderBook[next.type];

            if (prevOrderNo < nextOrderNo) {
                return 1;
            }

            return 0;
        });
        return memberTypeSortedMembers.map(member => {
            return {
                ...member,
                manipulationType: GROUP_MEMBER_MANIPULATION_TYPES.NEW,
            };
        });
    }, [formData]);

    return (
        <section>
            <header
                className={ styles.header }
            >
                <h2>
                    {
                        title
                    }
                </h2>
            </header>
            <article
                className={ styles.article }
            >
                <div
                    className={ styles.membersHeaderTextWrap }
                >
                    <span>
                        { headerText.memberCount.total } { sortedMembers.length }{ headerText.memberCount.unit }
                    </span>
                </div>
                <div
                    className={ styles.membersWrap }
                >
                    <MemberList 
                        list={ sortedMembers }
                        readonly={ true }
                    />
                </div>
            </article>
        </section>
    );
});

export default GroupPreviewForm;