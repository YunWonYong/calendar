import type { FC } from "react";
import { memo, useMemo } from "react";

import SelectBox from "@/components/form/SelectBox";
import Image from "@/components/Image";
import { GROUP_MEMBER_PROFILE_META_TYPE, GROUP_MEMBER_STATUS, GROUP_MEMBER_STATUS_TEXT, GROUP_MEMBER_TYPE, GROUP_MEMBER_TYPE_TEXT } from "@/domains/group/member";
import useLocale from "@/hooks/locale/useLocale";

import styles from "./GroupMemberMetadataList.module.css";

import FriendBadgeIcon from "@/assets/user/friend_icon.webp";
import NoFriendBadgeIcon from "@/assets/user/no_friend_icon.webp";

import type { SelectBoxOption } from "@/components/form/SelectBox";
import type { GroupMemberMetadataType, GroupMemberStatusTypes, GroupMemberTypes } from "@/domains/group/member";
import type { LocaleType } from "@/domains/locale/locale";

const GroupMemberMetadataList: FC<{ userId: number; metadataList: GroupMemberMetadataType[]; }> = ({ userId, metadataList }) => {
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

const GroupMemberMetadata: FC<{ userId: number; metadata: GroupMemberMetadataType; locale: LocaleType; }> = ({ userId, locale, metadata }) => {
    switch (metadata.type) {
        case GROUP_MEMBER_PROFILE_META_TYPE.STATUS:
            return <GroupMemberStatusList userId={ userId } status={ metadata.data } locale={ locale } />
        case GROUP_MEMBER_PROFILE_META_TYPE.TYPE:
            return <GroupMemberTypeList userId={ userId } type={ metadata.data } locale={ locale } />
        case GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS:
            return <GroupMemberFriendBadge userId={ userId } isFriend={ metadata.data } locale={ locale } />
    }
};

const GroupMemberStatusList: FC<{ userId: number; status: GroupMemberStatusTypes; locale: LocaleType; }> = memo(({ userId, status, locale }) => {
    const statusText = GROUP_MEMBER_STATUS_TEXT[locale];
    const { readonly, options } = useMemo(() => {
        const options: SelectBoxOption[] = [];
        let readonly = true;

        if (
            status === GROUP_MEMBER_STATUS.INVITED || 
            status === GROUP_MEMBER_STATUS.PENDING
        ) {
            options.push({ label: statusText[GROUP_MEMBER_STATUS.PENDING], value: GROUP_MEMBER_STATUS.PENDING, });
        } else if (
            status === GROUP_MEMBER_STATUS.BANNED || 
            status === GROUP_MEMBER_STATUS.KICKED ||
            status === GROUP_MEMBER_STATUS.LEFT
        ) {
            options.push({ label: statusText[status], value: status });
        } else {
            [
                GROUP_MEMBER_STATUS.JOINED,
                GROUP_MEMBER_STATUS.READ_ONLY,
                GROUP_MEMBER_STATUS.BANNED,
                GROUP_MEMBER_STATUS.KICKED,
            ].forEach(status => {
                options.push({ label: statusText[status], value: status, });
            });
            readonly = false;
        }

        return {
            readonly,
            options
        };

        // return {
        //     readonly: false,
        //     options: GROUP_MEMBER_STATUS_LIST.map((status) => {
        //         return { label: statusText[status], value: status, };
        //     }),
        // };
    }, [status, statusText]);
    return (
        <SelectBox 
            id={ `GROUP_MEMBER_STATUS_${userId}` }
            eventSource="GROUP_MEMBER_STATUS"
            onSelect={() => {}}
            value={ status }
            options={ options }
            readonly={ readonly }
            wrapClassName={ styles.memberStatusSelectBoxWrap }
            containerClassName={ styles.memberStatusSelectBoxContainer }
        />
    );
});

const GroupMemberTypeList: FC<{ userId: number; type: GroupMemberTypes; locale: LocaleType; }> = memo(({ userId, type, locale }) => {
    const typeText = GROUP_MEMBER_TYPE_TEXT[locale];
    const { readonly, options } = useMemo(() => {
        const options: SelectBoxOption[] = [];
        let readonly = true;

        if (type === GROUP_MEMBER_TYPE.LEADER) {
            options.push({ label: typeText[GROUP_MEMBER_TYPE.LEADER], value: GROUP_MEMBER_TYPE.LEADER, });
        } else {
            [
                GROUP_MEMBER_TYPE.SUB_LEADER,
                GROUP_MEMBER_TYPE.NORMAL,
            ].forEach(type => {
                options.push({ label: typeText[type], value: type, });
            });
            readonly = false;
        }

        return {
            readonly,
            options
        };
        // return {
        //     readonly: false,
        //     options: [
        //         GROUP_MEMBER_TYPE.LEADER,
        //         GROUP_MEMBER_TYPE.SUB_LEADER,
        //         GROUP_MEMBER_TYPE.NORMAL,
        //     ].map(type => {
        //         return { label: typeText[type], value: type, };
        //     })
        // };
    }, [type, typeText]);
    return (
        <SelectBox
            id={ `GROUP_MEMBER_TYPE_${userId}` }
            eventSource="GROUP_MEMBER_TYPE"
            onSelect={() => {}}
            value={ type }
            options={ options }
            readonly={ readonly }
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
