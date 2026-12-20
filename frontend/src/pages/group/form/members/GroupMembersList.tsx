
import type { ReactNode } from "react";
import { type FC, memo, useCallback, useMemo } from "react";

import Button from "@/components/Button";
import Container from "@/components/Container";
import { GROUP_MEMBER_INVALID_MESSAGE_CODE, GROUP_MEMBER_INVALID_MESSAGES, GROUP_MEMBER_PROFILE_META_TYPE, GROUP_MEMBER_TYPE, GROUP_MEMBER_TYPE_TEXT } from "@/domains/group/member";
import useAuth from "@/hooks/auth/useAuth";
import useGroupMembersForm from "@/hooks/group/form/member/UseGroupMembersForm";
import useLocale from "@/hooks/locale/useLocale";
import { isEmpty, isNullOrUndefined } from "@/lib/validation/validation";

import GroupMemberProfile from "./GroupMemberProfile";

import styles from "./GroupMembersList.module.css";

import type { GroupMemberFormDataType } from "@/domains/group/form";
import type { GroupMemberInvalidMessageCode, GroupMemberMetadataProps, GroupMemberMetaTypes, GroupMemberType, GroupMemberTypes } from "@/domains/group/member";


const GroupMembersList = () => {
    const { userInfo } = useAuth();
    const { members, removeMember } = useGroupMembersForm();
    const isLeaderUser = useMemo(() => {
        if (isNullOrUndefined(userInfo) || isNullOrUndefined(members.leader)) {
            return false;
        }

        return userInfo.id === members.leader.userId;
    }, [userInfo, members]);

    const remove = useCallback((userId: number) => {
        if (!isLeaderUser) {
            return;
        }

        removeMember(userId);
    }, [isLeaderUser, removeMember]);

    if (isNullOrUndefined(userInfo) || isNullOrUndefined(members.leader)) {
        return;
    }

    return (
        <div
            className={ styles.wrap }
        >
            <LeaderMember 
                memberType={ GROUP_MEMBER_TYPE.LEADER }
                data={ members.leader }
                isLeaderUser={ isLeaderUser }
            />
            <Members 
                memberType={ GROUP_MEMBER_TYPE.SUB_LEADER }
                list={ members.subLeader }
                isLeaderUser={ isLeaderUser }
                removeMember={ remove }
            />
            <Members 
                memberType={ GROUP_MEMBER_TYPE.NORMAL }
                list={ members.normal }
                isLeaderUser={ isLeaderUser }
                removeMember={ remove }
            />
        </div>
    );
};

type LeaderMemberProps = {
    memberType: GroupMemberTypes; 
    data: GroupMemberFormDataType | null;
    isLeaderUser: boolean;
    invalidMessageCode?: GroupMemberInvalidMessageCode;
};

const LeaderMember: FC<LeaderMemberProps> = memo(({ memberType, data, invalidMessageCode, isLeaderUser }) => {
    const { userInfo } = useAuth();
    const invalidTextBoxProps = useMemo(() => {
        if (invalidMessageCode) {
            return {
                messageCode: invalidMessageCode,
                isError: true,
            };
        }

        return {
            messageCode: GROUP_MEMBER_INVALID_MESSAGE_CODE.LEADER_EMPTY,
        };
    }, [memberType, invalidMessageCode]);
    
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
                <div
                    className={ styles.member }
                >
                    {
                        isNullOrUndefined(data)
                            ?   <InvalidTextBox 
                                    { ...invalidTextBoxProps }
                                />
                            :   <Member 
                                    data={ data }
                                    isMe={ isLeaderUser }
                                    isLeader={ isLeaderUser }
                                />
                    }
                </div>
            </article>
        </Section>
    );
});

type MembersProps = {
    memberType: GroupMemberTypes; 
    list: GroupMemberFormDataType[];
    isLeaderUser: boolean;
    removeMember: (userId: number) => void;
    invalidMessageCode?: GroupMemberInvalidMessageCode;
};

const Members: FC<MembersProps> = memo(({ memberType, list, invalidMessageCode, isLeaderUser, removeMember }) => {
    const { userInfo } = useAuth();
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

    if (isNullOrUndefined(userInfo)) {
        return;
    }

    return (
        <Section
            memberType={ memberType }
        >
            {
                isEmpty(list)
                    ?   <InvalidTextBox 
                            { ...invalidTextBoxProps }
                        />
                    :   <MemberList 
                            list={ list }
                            userId={ userInfo.id }
                            isLeaderUser={ isLeaderUser }
                            removeMember={ removeMember }
                        />
            }
        </Section>
    );
});

export type MemberListProps = {
    list: GroupMemberFormDataType[];
    isLeaderUser?: boolean;
    userId?: number;
    readonly?: boolean;
    removeMember?: (userId: number) => void;
};

export const MemberList: FC<MemberListProps> = ({ list, userId, isLeaderUser, readonly, removeMember }) => {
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
                            <li
                                key={ member.userId }
                                className={ styles.member }
                            >
                                <Member 
                                    data={ member }
                                    isMe={ userId === member.userId }
                                    isLeader={ isLeaderUser }
                                    readonly={ readonly }
                                />
                                <div
                                    className={ styles.buttonBox }
                                >
                                    {
                                        !readonly &&
                                            <Button 
                                                eventName="GROUP_MEMBER_REMOVE"
                                                size="small"
                                                color="red"
                                                title="삭제"
                                                onClick={() => {
                                                    if (removeMember) {
                                                        removeMember(member.userId);
                                                    }
                                                }}
                                                disabled={ !isLeaderUser }
                                            />
                                    }
                                </div>
                            </li>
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
};

const Section: FC<SectionProps> = memo(({ memberType, children }) => {
    const { locale } = useLocale();
    return (
        <section
            className={ styles.section }
            data-member-type={ memberType }
        >
            <header>
                <h5>
                    { 
                        GROUP_MEMBER_TYPE_TEXT[locale][memberType]
                    }
                </h5>
            </header>
            {
                children
            }
        </section>
    );
});

type MemberProps = {
    data: GroupMemberFormDataType; 
    isMe: boolean;
    readonly?: boolean;
    isLeader?: boolean;
};

const makeGroupMemberMetadataProp = <T, > (type: GroupMemberMetaTypes, data: T, disabled: boolean, readonly: boolean) => {
    return {
        type,
        data,
        readonly,
        disabled,
    };
};

const Member: FC<MemberProps> = memo(({ data, readonly = false, isLeader = false, }) => {
    const groupMemberProps = useMemo(() => {
        const profile: GroupMemberType = {
            ...data,
            isFriend: false,
        };
        const groupMemberMetadataProps: GroupMemberMetadataProps = {
            [GROUP_MEMBER_PROFILE_META_TYPE.TYPE]: makeGroupMemberMetadataProp(
                GROUP_MEMBER_PROFILE_META_TYPE.TYPE,
                data.type,
                !isLeader,
                readonly,
            ),
            [GROUP_MEMBER_PROFILE_META_TYPE.STATUS]: makeGroupMemberMetadataProp(
                GROUP_MEMBER_PROFILE_META_TYPE.TYPE,
                data.status,
                !isLeader,
                readonly,
            ),
        };
        
        if (data.type !== GROUP_MEMBER_TYPE.LEADER) {
            groupMemberMetadataProps[GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS] = makeGroupMemberMetadataProp(
                GROUP_MEMBER_PROFILE_META_TYPE.TYPE,
                profile.isFriend === true,
                !isLeader,
                readonly,
            );
        }

        return {
            profile,
            metadata: groupMemberMetadataProps,
        };
    }, [data, readonly, isLeader]);
    
    return (
        <GroupMemberProfile { ...groupMemberProps } />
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