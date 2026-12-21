import type { FC } from "react";
import { memo, useCallback, useMemo } from "react";

import { consoleLogger } from "@/analytics/logger/console";
import SelectBox from "@/components/form/SelectBox";
import Image from "@/components/Image";
import { GROUP_MEMBER_PROFILE_META_TYPE, GROUP_MEMBER_STATUS, GROUP_MEMBER_STATUS_TEXT, GROUP_MEMBER_TYPE, GROUP_MEMBER_TYPE_TEXT } from "@/domains/group/member";
import useGroupMembersAction from "@/hooks/group/form/member/UseGroupMembersAction";
import useLocale from "@/hooks/locale/useLocale";

import styles from "./GroupMemberMetadataList.module.css";

import FriendBadgeIcon from "@/assets/user/friend_icon.webp";
import NoFriendBadgeIcon from "@/assets/user/no_friend_icon.webp";

import type { SelectBoxOption } from "@/components/form/SelectBox";
import type { GroupMemberMetadataProp, GroupMemberStatusTypes, GroupMemberTypes } from "@/domains/group/member";
import type { LocaleType } from "@/domains/locale/locale";

const GroupMemberMetadataList: FC<{ userId: number; metadataList: GroupMemberMetadataProp[]; }> = ({ userId, metadataList }) => {
    const { locale } = useLocale();
    return (
        <div
            className={ styles.wrap }
        >
            {
                metadataList.map((metadata) => {
                    return (
                        <GroupMemberMetadata
                            key={ metadata.type }
                            userId={ userId }
                            metadata={ metadata }
                            locale={ locale }
                        />
                    );
                })
            }
        </div>
    );
};


const GroupMemberMetadata: FC<{ userId: number; metadata: GroupMemberMetadataProp; locale: LocaleType; }> = ({ userId, locale, metadata }) => {
    switch (metadata.type) {
        case GROUP_MEMBER_PROFILE_META_TYPE.STATUS:
            return <GroupMemberStatusList { ...metadata } userId={ userId } status={ metadata.data } locale={ locale } />
        case GROUP_MEMBER_PROFILE_META_TYPE.TYPE:
            return <GroupMemberTypeList { ...metadata } userId={ userId } type={ metadata.data } locale={ locale } />
        case GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS:
            return <GroupMemberFriendBadge userId={ userId } isFriend={ metadata.data } locale={ locale } />
    }
};

type DefaultProps = {
    readonly: boolean;
    disabled: boolean;
};

const validationMemberStatus = (optionValue: string | number): optionValue is GroupMemberStatusTypes => {
    return Object.hasOwn(GROUP_MEMBER_STATUS, optionValue);
};

const checkChangeableMemberStatus = (status: GroupMemberStatusTypes) => {
    return GROUP_MEMBER_STATUS.JOINED  === status ||
        GROUP_MEMBER_STATUS.READ_ONLY  === status ||
        GROUP_MEMBER_STATUS.BANNED  === status ||
        GROUP_MEMBER_STATUS.KICKED  === status;
};

const GroupMemberStatusList: FC<{ userId: number; status: GroupMemberStatusTypes; locale: LocaleType; } & DefaultProps> = memo(({ userId, status, locale, readonly, disabled }) => {
    const { modifyMemberStatus } = useGroupMembersAction();
    const statusText = GROUP_MEMBER_STATUS_TEXT[locale];
    const { options, changeableMemberStatus } = useMemo(() => {
        const options: SelectBoxOption[] = [];
        let changeableMemberStatus = false;

        if (checkChangeableMemberStatus(status)) {
            [
                GROUP_MEMBER_STATUS.JOINED,
                GROUP_MEMBER_STATUS.READ_ONLY,
                GROUP_MEMBER_STATUS.BANNED,
                GROUP_MEMBER_STATUS.KICKED,
            ].forEach(status => {
                options.push({ label: statusText[status], value: status, });
            });
            changeableMemberStatus = true;
        } else {
            options.push({ label: statusText[status], value: status, });
        }

        return {
            options,
            changeableMemberStatus,
        };
        // const options: SelectBoxOption[] = [];
        // const changeableMemberStatus = true;
        // [
        //     GROUP_MEMBER_STATUS.JOINED,
        //     GROUP_MEMBER_STATUS.BANNED,
        //     GROUP_MEMBER_STATUS.KICKED,
        //     GROUP_MEMBER_STATUS.LEFT,
        //     GROUP_MEMBER_STATUS.PENDING,
        //     GROUP_MEMBER_STATUS.READ_ONLY,
        //     GROUP_MEMBER_STATUS.INVITED
        // ].forEach(status => {
        //     options.push({ label: statusText[status], value: status, });
        // });

        // return {
        //     options,
        //     changeableMemberStatus,
        // };
    }, [status, statusText]);

    const onSelect = useCallback((optionValue: string | number) => {
        if (validationMemberStatus(optionValue) && optionValue !== status) {
            modifyMemberStatus(userId, optionValue);
        }
    }, [modifyMemberStatus, userId, status]);
    return (
        <SelectBox 
            id={ `GROUP_MEMBER_STATUS_${userId}` }
            eventSource="GROUP_MEMBER_STATUS"
            onSelect={ onSelect }
            value={ status }
            options={ options }
            readonly={ disabled || readonly || !changeableMemberStatus }
            wrapClassName={ styles.memberStatusSelectBoxWrap }
            containerClassName={ styles.memberStatusSelectBoxContainer }
        />
    );
});

const validationMemberType = (optionValue: string | number): optionValue is GroupMemberTypes => {
    return Object.values(GROUP_MEMBER_TYPE).filter(type => type === optionValue).length > 0;
};

const GroupMemberTypeList: FC<{ userId: number; type: GroupMemberTypes; locale: LocaleType; } & DefaultProps> = memo(({ userId, type, locale, readonly, disabled }) => {
    const { modifyMemberType } = useGroupMembersAction();
    const typeText = GROUP_MEMBER_TYPE_TEXT[locale];
    const { options, changeableMemberType } = useMemo(() => {
        const options: SelectBoxOption[] = [];
        let changeableMemberType = false;

        if (type === GROUP_MEMBER_TYPE.LEADER) {
            options.push({ label: typeText[GROUP_MEMBER_TYPE.LEADER], value: GROUP_MEMBER_TYPE.LEADER, });
        } else {
            [
                GROUP_MEMBER_TYPE.SUB_LEADER,
                GROUP_MEMBER_TYPE.NORMAL,
            ].forEach(type => {
                options.push({ label: typeText[type], value: type, });
            });
            changeableMemberType = true;
        }

        return {
            options,
            changeableMemberType,
        };
    }, [type, typeText]);

    const onSelect = useCallback((optionValue: string | number) => {
        consoleLogger.debug("GroupMemberTypeList-onSelect optionValue: ", optionValue, " propValue: ", type);

        if (validationMemberType(optionValue) && optionValue !== type) {
            modifyMemberType(userId, optionValue);
        }
    }, [modifyMemberType, userId, type]);
    return (
        <SelectBox
            id={ `GROUP_MEMBER_TYPE_${userId}` }
            eventSource="GROUP_MEMBER_TYPE"
            onSelect={ onSelect }
            value={ type }
            options={ options }
            readonly={ disabled || readonly || !changeableMemberType }
            wrapClassName={ styles.memberTypeSelectBoxWrap }
            containerClassName={ styles.memberTypeSelectBoxContainer }
        />
    );
});

const GroupMemberFriendBadge: FC<{ userId: number; isFriend: boolean; locale: LocaleType; }> = memo(({ isFriend }) => {
    return (
        <div
            className={ styles.friendBadgeWrap }
        >
            <Image 
                alt={ isFriend? "friend icon": "no friend icon" }
                src={ isFriend? FriendBadgeIcon: NoFriendBadgeIcon }
                className={ styles.friendBadge }
            />
        </div>
    );
});

export default GroupMemberMetadataList;
