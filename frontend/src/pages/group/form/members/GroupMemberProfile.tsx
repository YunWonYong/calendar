import type { FC } from "react";
import { memo, useMemo } from "react";

import UserProfileImage from "@/components/user/profile/UserProfileImage";
import { GROUP_MEMBER_PROFILE_META_TYPE, ORDERED_GROUP_MEMBER_METADATA_TYPES } from "@/domains/group/member";
import { isNullOrUndefined } from "@/lib/validation/validation";

import GroupMemberMetadataList from "./GroupMemberMetadataList";

import styles from "./GroupMemberProfile.module.css";

import type { GroupMemberMetadataProps, GroupMemberMetadataType, GroupMemberMetaTypes, GroupMemberStatusTypes, GroupMemberTypes } from "@/domains/group/member";
import type { UserProfileType } from "@/domains/user/userType";

const assertMetadataType = <T, > (m: unknown) => {
    return m as T;
};

const makeMetadata = (metadataType: GroupMemberMetaTypes, metadata: boolean | GroupMemberTypes | GroupMemberStatusTypes): GroupMemberMetadataType => {
    switch (metadataType) {
        case GROUP_MEMBER_PROFILE_META_TYPE.TYPE:
            return {
                type: GROUP_MEMBER_PROFILE_META_TYPE.TYPE,
                data: assertMetadataType(metadata),
            };
        case GROUP_MEMBER_PROFILE_META_TYPE.STATUS:
            return {
                type: GROUP_MEMBER_PROFILE_META_TYPE.STATUS,
                data: assertMetadataType(metadata),
            };
        case GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS:
            return {
                type: GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS,
                data: assertMetadataType(metadata),
            };
    }
};

const GroupMemberProfile: FC<{ profile: UserProfileType; metadata?: GroupMemberMetadataProps; }> = memo(({ profile, metadata = {} }) => {
    const metadataList = useMemo(() => {
        const list: GroupMemberMetadataType[] = [];
        ORDERED_GROUP_MEMBER_METADATA_TYPES.forEach(metadataType => {
            const m = metadata[metadataType];

            if (isNullOrUndefined(m)) {
                return;
            }

            list.push(makeMetadata(metadataType, m));
        });
        return list;
    }, [metadata]);
    return (
        <div
            className={ styles.wrap }
        >
            <UserProfileImage 
                alt={ `${profile.userId} profile image` }
                profileImage={ profile.profileImage }
                profileImageType={ profile.profileImageType }
                size="middle"
            />
            <div
                className={ styles.infoWrap }
            >
                <div
                    className={ styles.nicknameWrap }
                >
                    <span
                        className={ styles.nickname }
                    >
                        {
                            profile.nickname
                        }
                        {
                            profile.tag &&
                                <span
                                    className={ styles.tag }
                                >
                                    #
                                    {
                                        profile.tag
                                    }
                                </span>
                        }
                    </span>
                </div>
                <GroupMemberMetadataList 
                    userId={ profile.userId }
                    metadataList={ metadataList }
                />
            </div>
        </div>
    );
});

export default GroupMemberProfile;