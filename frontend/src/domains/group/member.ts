import { LOCALE } from "../locale/locale";

import type { LocaleType } from "../locale/locale";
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

export const GROUP_MEMBER_TYPE_TEXT: Record<LocaleType, Record<GroupMemberTypes, string>> = {
    [LOCALE.KR]: {
        [GROUP_MEMBER_TYPE.LEADER]: "그룹장",
        [GROUP_MEMBER_TYPE.SUB_LEADER]: "부그룹장",
        [GROUP_MEMBER_TYPE.NORMAL]: "그룹원",
    },
    [LOCALE.EN]: {
        [GROUP_MEMBER_TYPE.LEADER]: "Leader",
        [GROUP_MEMBER_TYPE.SUB_LEADER]: "Deputy Leader",
        [GROUP_MEMBER_TYPE.NORMAL]: "Member",
    },
    [LOCALE.ZH]: {
        [GROUP_MEMBER_TYPE.LEADER]: "群主",
        [GROUP_MEMBER_TYPE.SUB_LEADER]: "副群主",
        [GROUP_MEMBER_TYPE.NORMAL]: "群成员",
    },
    [LOCALE.JP]: {
        [GROUP_MEMBER_TYPE.LEADER]: "リーダー",
        [GROUP_MEMBER_TYPE.SUB_LEADER]: "副リーダー",
        [GROUP_MEMBER_TYPE.NORMAL]: "メンバー",
    },
};

export const GROUP_MEMBER_INVALID_MESSAGE_CODE = {
    LEADER_EMPTY: "LEADER_EMPTY",
    SUB_LEADER_EMPTY: "SUB_LEADER_EMPTY",
    NORMAL_EMPTY: "NORMAL_EMPTY",
} as const;

export type GroupMemberInvalidMessageCode = typeof GROUP_MEMBER_INVALID_MESSAGE_CODE[keyof typeof GROUP_MEMBER_INVALID_MESSAGE_CODE];

export const GROUP_MEMBER_INVALID_MESSAGES: Record<LocaleType, Record<GroupMemberInvalidMessageCode, string>> = {
    [LOCALE.KR]: {
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.LEADER_EMPTY]: "그룹장 데이터가 없습니다.",
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.SUB_LEADER_EMPTY]: "부그룹장 데이터가 없습니다.",
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.NORMAL_EMPTY]: "그룹원 데이터가 없습니다.",
    },
    [LOCALE.EN]: {
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.LEADER_EMPTY]: "No leader data available.",
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.SUB_LEADER_EMPTY]: "No deputy leader data available.",
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.NORMAL_EMPTY]: "No member data available.",
    },
    [LOCALE.ZH]: {
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.LEADER_EMPTY]: "没有群主数据。",
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.SUB_LEADER_EMPTY]: "没有副群主数据。",
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.NORMAL_EMPTY]: "没有群成员数据。",
    },
    [LOCALE.JP]: {
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.LEADER_EMPTY]: "リーダーのデータがありません。",
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.SUB_LEADER_EMPTY]: "副リーダーのデータがありません。",
        [GROUP_MEMBER_INVALID_MESSAGE_CODE.NORMAL_EMPTY]: "メンバーのデータがありません。",
    },
};

export const GROUP_MEMBER_ERROR_CODE = {
    REQUIRED_LEADER_MEMBER: "REQUIRED_LEADER_MEMBER",
    EXCEED_LEADER_MEMBER: "EXCEED_LEADER_MEMBER",
    EXCEED_SUB_LEADER_MEMBERS: "EXCEED_SUB_LEADER_MEMBERS",
    EXCEED_NORMAL_MEMBERS: "EXCEED_NORMAL_MEMBERS",
    NOT_FOUND_MEMBER: "NOT_FOUND_MEMBER",
} as const;

export type GroupMemberErrorCode = typeof GROUP_MEMBER_ERROR_CODE[keyof typeof GROUP_MEMBER_ERROR_CODE];