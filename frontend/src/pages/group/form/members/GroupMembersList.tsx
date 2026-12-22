
import type { FC, ReactNode } from "react";
import { memo, useMemo, useState } from "react";

import Button from "@/components/Button";
import Container from "@/components/Container";
import { GROUP_MEMBER_INVALID_MESSAGE_CODE, GROUP_MEMBER_INVALID_MESSAGES, GROUP_MEMBER_PROFILE_META_TYPE, GROUP_MEMBER_TYPE, GROUP_MEMBERS_LIST_HEADER_TEXT, GROUP_MEMBERS_LIST_REMOVE_BUTTON_TITLE } from "@/domains/group/member";
import useAuth from "@/hooks/auth/useAuth";
import useGroupMembersAction from "@/hooks/group/form/member/UseGroupMembersAction";
import useGroupMembersForm from "@/hooks/group/form/member/UseGroupMembersForm";
import useLocale from "@/hooks/locale/useLocale";
import { isEmpty, isNullOrUndefined } from "@/lib/validation/validation";

import GroupMemberProfile from "./GroupMemberProfile";

import styles from "./GroupMembersList.module.css";

import type { GroupMemberFormDataType } from "@/domains/group/form";
import type { GroupMemberInvalidMessageCode, GroupMemberMetadataProps, GroupMemberMetaTypes, GroupMemberType, GroupMemberTypes } from "@/domains/group/member";


const GroupMembersList = () => {
    const { members } = useGroupMembersForm();

    if (isNullOrUndefined(members.leader)) {
        return (
            <InvalidTextBox 
                isError={ true }
                messageCode={ GROUP_MEMBER_INVALID_MESSAGE_CODE.LEADER_EMPTY }
            />
        );
    }

    return (
        <div
            className={ styles.wrap }
        >
            <LeaderMember 
                memberType={ GROUP_MEMBER_TYPE.LEADER }
                data={ members.leader }
            />
            <Members 
                memberType={ GROUP_MEMBER_TYPE.SUB_LEADER }
                list={ members.subLeader }
            />
            <Members 
                memberType={ GROUP_MEMBER_TYPE.NORMAL }
                list={ members.normal }
            />
        </div>
    );
};

type LeaderMemberProps = {
    memberType: GroupMemberTypes; 
    data: GroupMemberFormDataType;
};

const LeaderMember: FC<LeaderMemberProps> = memo(({ memberType, data }) => {
    const { userInfo } = useAuth();
    const { isCurrentUserGroupLeader } = useGroupMembersForm();

    if (isNullOrUndefined(userInfo)) {
        return;
    }

    return (
        <Section
            memberType={ memberType }
        >
            <article
                className={ styles.article }
            >
                <Member 
                    data={ data }
                    isMe={ isCurrentUserGroupLeader }
                    isCurrentUserGroupLeader={ isCurrentUserGroupLeader }
                    readonly={ true }
                />
            </article>
        </Section>
    );
});

type MembersProps = {
    memberType: GroupMemberTypes; 
    list: GroupMemberFormDataType[];
    invalidMessageCode?: GroupMemberInvalidMessageCode;
};

const Members: FC<MembersProps> = memo(({ memberType, list, invalidMessageCode }) => {
    const invalidTextBoxProps = useMemo(() => {
        if (invalidMessageCode) {
            return {
                messageCode: invalidMessageCode,
                isError: true,
            };
        }
        
        let messageCode: GroupMemberInvalidMessageCode = GROUP_MEMBER_INVALID_MESSAGE_CODE.NORMAL_EMPTY;

        if (memberType === GROUP_MEMBER_TYPE.SUB_LEADER) {
            messageCode = GROUP_MEMBER_INVALID_MESSAGE_CODE.SUB_LEADER_EMPTY;
        }

        return {
            messageCode
        };
    }, [memberType, invalidMessageCode]);
    return (
        <Section
            memberType={ memberType }
            count={ list.length }
        >
            {
                isEmpty(list)
                    ?   <InvalidTextBox 
                            { ...invalidTextBoxProps }
                        />
                    :   <MemberList 
                            list={ list }
                        />
            }
        </Section>
    );
});

export type MemberListProps = {
    list: GroupMemberFormDataType[];
    readonly?: boolean;
};

export const MemberList: FC<MemberListProps> = ({ list, readonly }) => {
    const { userInfo } = useAuth();
    const { isCurrentUserGroupLeader } = useGroupMembersForm();
    const [openedMemberUserId, setOpenedMemberUserId] = useState<number | undefined>();

    if (isNullOrUndefined(userInfo)) {
        return;
    }

    const onSelect = (userId: number) => {
        setOpenedMemberUserId(userId);
    };

    return (
        <Container
            className={ styles.article }
        >
            <ul
                className={ styles.members }
            >
                {
                    list.map((member) => {
                        return (
                            <Member 
                                key={ member.userId }
                                data={ member }
                                isMe={ userInfo.id === member.userId }
                                isCurrentUserGroupLeader={ isCurrentUserGroupLeader }
                                readonly={ readonly }
                                openedMemberUserId={ openedMemberUserId }
                                onSelect={ onSelect }
                            />
                        );
                    })
                }
            </ul>
        </Container>
    );
};

type SectionProps = {
    memberType: GroupMemberTypes;
    children: ReactNode;
    count?: number;
};

const Section: FC<SectionProps> = memo(({ memberType, children, count }) => {
    const { locale } = useLocale();
    const { memberTypeText, memberCount } = GROUP_MEMBERS_LIST_HEADER_TEXT[locale];
    return (
        <section
            className={ styles.section }
            data-member-type={ memberType }
        >
            <header
                className={ styles.header }
            >
                <h5>
                    { 
                        memberTypeText[memberType]
                    }
                </h5>
                {
                    count &&
                        <div
                            className={ styles.headerTotalTextBox }
                        >
                            <span>
                                { memberCount.total } { count }{ memberCount.unit } 
                            </span>
                        </div>
                }
            </header>
            {
                children
            }
        </section>
    );
});

type MemberProps = {
    data: GroupMemberFormDataType; 
    isCurrentUserGroupLeader: boolean;
    isMe: boolean;
    readonly?: boolean;
    openedMemberUserId?: number;
    onSelect?: (userId: number) => void;
};

const makeGroupMemberMetadataProp = <T, > (type: GroupMemberMetaTypes, data: T, disabled: boolean, readonly: boolean) => {
    return {
        type,
        data,
        readonly,
        disabled,
    };
};

const Member: FC<MemberProps> = memo(({ data, readonly = false, isCurrentUserGroupLeader, openedMemberUserId, onSelect }) => {
    const { locale } = useLocale();
    const { removeMember } = useGroupMembersAction();
    const groupMemberProps = useMemo(() => {
        const profile: GroupMemberType = {
            ...data,
            isFriend: false,
        };
        const groupMemberMetadataProps: GroupMemberMetadataProps = {
            [GROUP_MEMBER_PROFILE_META_TYPE.TYPE]: makeGroupMemberMetadataProp(
                GROUP_MEMBER_PROFILE_META_TYPE.TYPE,
                data.type,
                !isCurrentUserGroupLeader,
                readonly,
            ),
            [GROUP_MEMBER_PROFILE_META_TYPE.STATUS]: makeGroupMemberMetadataProp(
                GROUP_MEMBER_PROFILE_META_TYPE.STATUS,
                data.status,
                !isCurrentUserGroupLeader,
                readonly,
            ),
        };
        
        if (data.type !== GROUP_MEMBER_TYPE.LEADER) {
            groupMemberMetadataProps[GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS] = makeGroupMemberMetadataProp(
                GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS,
                profile.isFriend === true,
                !isCurrentUserGroupLeader,
                readonly,
            );
        }

        return {
            profile,
            metadata: groupMemberMetadataProps,
        };
    }, [data, readonly, isCurrentUserGroupLeader]);
    
    return (
        <li
            className={ styles.member }
            onClick={() => {
                if (onSelect) {
                    onSelect(data.userId);
                }
            }}
            data-select-open={ data.userId === openedMemberUserId }
        >
            <GroupMemberProfile { ...groupMemberProps } />
            <div
                className={ styles.buttonBox }
            >
                {
                    !readonly && isCurrentUserGroupLeader &&
                        <Button 
                            eventName="GROUP_MEMBER_REMOVE"
                            size="small"
                            color="red"
                            title={ GROUP_MEMBERS_LIST_REMOVE_BUTTON_TITLE[locale] }
                            onClick={() => {
                                if (removeMember) {
                                    removeMember(data.userId);
                                }
                            }}
                        />
                }
            </div>
        </li>
    );
});

const InvalidTextBox: FC<{ messageCode: GroupMemberInvalidMessageCode; isError?: boolean; }> = memo(({ messageCode, isError }) => {
    const { locale } = useLocale();
    return (
        <div
            className={ styles.article }
        >
            <div
                className={ styles.invalidTextBox }
                data-is-error={ isError }
            >
                {
                    GROUP_MEMBER_INVALID_MESSAGES[locale][messageCode]
                }
            </div>
        </div>
    );
});

export default GroupMembersList;