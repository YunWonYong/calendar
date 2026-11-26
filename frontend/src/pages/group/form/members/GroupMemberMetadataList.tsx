import type { FC } from "react";
import { memo } from "react";

import Image from "@/components/Image";
import { GROUP_MEMBER_PROFILE_META_TYPE } from "@/domains/group/member";

import styles from "./GroupMemberMetadataList.module.css";

import FriendBadgeIcon from "@/assets/user/friend_icon.webp";
import NoFriendBadgeIcon from "@/assets/user/no_friend_icon.webp";

import type { GroupMemberMetadataType, GroupMemberStatusTypes, GroupMemberTypes } from "@/domains/group/member";

const GroupMemberMetadataList: FC<{ metadataList: GroupMemberMetadataType[]; }> = ({ metadataList }) => {
    return (
        <div
            className={ styles.wrap }
        >
            {
                metadataList.map((metadata) => {
                    return (
                        <GroupMemberMetadata
                            key={ metadata.type }
                            metadata={ metadata }
                        />
                    );
                })
            }
        </div>
    );
};

const GroupMemberMetadata: FC<{ metadata: GroupMemberMetadataType; }> = ({ metadata }) => {
    switch (metadata.type) {
        case GROUP_MEMBER_PROFILE_META_TYPE.STATUS:
            return <GroupMemberStatusList status={ metadata.data } />
        case GROUP_MEMBER_PROFILE_META_TYPE.TYPE:
            return <GroupMemberTypeList type={ metadata.data } />
        case GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS:
            return <GroupMemberFriendBadge isFriend={ metadata.data } />
    }
};

const GroupMemberStatusList: FC<{ status: GroupMemberStatusTypes; }> = memo(({ status }) => {
    return (
        <div>
            {
                status
            }
        </div>
    );
});

const GroupMemberTypeList: FC<{ type: GroupMemberTypes; }> = memo(({ type }) => {
    return (
        <div>
            {
                type
            }
        </div>
    );
});

const GroupMemberFriendBadge: FC<{ isFriend: boolean; }> = memo(({ isFriend }) => {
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