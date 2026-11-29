import type { UserProfileImageType } from "../user/userType";

export const GROUP_MEMBER_STATUS = {
    PENDING: "PENDING",
    INVITED: "INVITED",
    JOINED: "JOINED",
    KICKED: "KICKED",
    BANNED: "BANNED",
    READ_ONLY: "READ_ONLY",
    LEFT: "LEFT",
} as const;
export type GroupMemberStatusTypes = typeof GROUP_MEMBER_STATUS[keyof typeof GROUP_MEMBER_STATUS];

export const GROUP_MEMBER_TYPE = {
    LEADER: "leader",
    SUB_LEADER: "subLeader",
    NORMAL: "normal",
} as const;
export type GroupMemberTypes = typeof GROUP_MEMBER_TYPE[keyof typeof GROUP_MEMBER_TYPE];

export const GROUP_MEMBER_MANIPULATION_TYPES = {
    NEW: "NEW",
    MODIFY: "MODIFY",
    REMOVE: "REMOVE",
    NONE: "NONE",
} as const;

export type GroupMemberManipulationType = typeof GROUP_MEMBER_MANIPULATION_TYPES[keyof typeof GROUP_MEMBER_MANIPULATION_TYPES];

export type GroupMemberType = {
    userId: number;
    type: GroupMemberTypes;
    tag: string;
    nickname: string;
    profileImage: string;
    profileImageType: UserProfileImageType;
    status: GroupMemberStatusTypes;
};

export const GROUP_MEMBER_PROFILE_META_TYPE = {
    STATUS: "status",
    TYPE: "type",
    FRIENDS: "friends",
} as const;

export type GroupMemberMetaTypes = typeof GROUP_MEMBER_PROFILE_META_TYPE[keyof typeof GROUP_MEMBER_PROFILE_META_TYPE];

export const ORDERED_GROUP_MEMBER_METADATA_TYPES: GroupMemberMetaTypes[] = [
    GROUP_MEMBER_PROFILE_META_TYPE.TYPE,
    GROUP_MEMBER_PROFILE_META_TYPE.STATUS,
    GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS,
];

export type GroupMemberMetadataType = 
    {
        type: typeof GROUP_MEMBER_PROFILE_META_TYPE.STATUS,
        data: GroupMemberStatusTypes;
    } |
    {
        type: typeof GROUP_MEMBER_PROFILE_META_TYPE.TYPE,
        data: GroupMemberTypes;
    } |
    {
        type: typeof GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS,
        data: boolean;
    };

export type GroupMemberMetadataProps = Partial<
    {
        [GROUP_MEMBER_PROFILE_META_TYPE.TYPE]: GroupMemberTypes;
        [GROUP_MEMBER_PROFILE_META_TYPE.STATUS]: GroupMemberStatusTypes;
        [GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS]: boolean;
    }
>;

export type GroupMemberServerData = {
    [GROUP_MEMBER_TYPE.LEADER]: GroupMemberType;
    [GROUP_MEMBER_TYPE.SUB_LEADER]: GroupMemberType[];
    [GROUP_MEMBER_TYPE.NORMAL]: GroupMemberType[];
};