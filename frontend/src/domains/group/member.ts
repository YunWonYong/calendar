import { LOCALE } from "../locale/locale";

import type { LocaleType } from "../locale/locale";
import type { UserProfileType } from "../user/userType";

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
    type: GroupMemberTypes;
    status: GroupMemberStatusTypes;
} & UserProfileType;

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

export type GroupMemeberMetadata<T> = {
    type: GroupMemberMetaTypes;
    data: T;
    readonly: boolean;
    disabled: boolean;
};

export type GroupMemberMetadataPropTypes = 
    GroupMemeberMetadata<GroupMemberTypes>
    | GroupMemeberMetadata<GroupMemberStatusTypes>
    | GroupMemeberMetadata<boolean>;

export type GroupMemberMetadataProp =
    {
        type: typeof GROUP_MEMBER_PROFILE_META_TYPE.TYPE;
        data: GroupMemberTypes;
        readonly: boolean;
        disabled: boolean;
    } | 
    {
        type: typeof GROUP_MEMBER_PROFILE_META_TYPE.STATUS;
        data: GroupMemberStatusTypes;
        readonly: boolean;
        disabled: boolean;
    } | 
    {
        type: typeof GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS;
        data: boolean;
        readonly: boolean;
        disabled: boolean;
    };

export type GroupMemberMetadataProps = Partial<
    {
        [GROUP_MEMBER_PROFILE_META_TYPE.TYPE]: GroupMemeberMetadata<GroupMemberTypes>;
        [GROUP_MEMBER_PROFILE_META_TYPE.STATUS]: GroupMemeberMetadata<GroupMemberStatusTypes>;
        [GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS]: GroupMemeberMetadata<boolean>;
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
        [GROUP_MEMBER_TYPE.SUB_LEADER]: "Vice Leader",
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
    MANIPULATION_FORBIDDEN: "MANIPULATION_FORBIDDEN",
    REQUIRED_LEADER_MEMBER: "REQUIRED_LEADER_MEMBER",
    EXCEED_LEADER_MEMBER: "EXCEED_LEADER_MEMBER",
    EXCEED_SUB_LEADER_MEMBERS: "EXCEED_SUB_LEADER_MEMBERS",
    EXCEED_NORMAL_MEMBERS: "EXCEED_NORMAL_MEMBERS",
    NOT_FOUND_MEMBER: "NOT_FOUND_MEMBER",
} as const;

export type GroupMemberErrorCode = typeof GROUP_MEMBER_ERROR_CODE[keyof typeof GROUP_MEMBER_ERROR_CODE];

export const GROUP_MEMBER_STATUS_LIST: GroupMemberStatusTypes[] = [
    GROUP_MEMBER_STATUS.INVITED,
    GROUP_MEMBER_STATUS.PENDING,
    GROUP_MEMBER_STATUS.JOINED,
    GROUP_MEMBER_STATUS.READ_ONLY,
    GROUP_MEMBER_STATUS.BANNED,
    GROUP_MEMBER_STATUS.KICKED,
    GROUP_MEMBER_STATUS.LEFT,
];

export const GROUP_MEMBER_STATUS_TEXT: Record<LocaleType, Record<GroupMemberStatusTypes, string>> = {
    [LOCALE.KR]: {
        [GROUP_MEMBER_STATUS.BANNED]: "차단됨",
        [GROUP_MEMBER_STATUS.INVITED]: "초대됨",
        [GROUP_MEMBER_STATUS.JOINED]: "가입됨",
        [GROUP_MEMBER_STATUS.KICKED]: "강제 퇴장됨",
        [GROUP_MEMBER_STATUS.LEFT]: "탈퇴함",
        [GROUP_MEMBER_STATUS.PENDING]: "승인 대기",
        [GROUP_MEMBER_STATUS.READ_ONLY]: "읽기 전용",
    },
    [LOCALE.EN]: {
        [GROUP_MEMBER_STATUS.BANNED]: "Banned",
        [GROUP_MEMBER_STATUS.INVITED]: "Invited",
        [GROUP_MEMBER_STATUS.JOINED]: "Joined",
        [GROUP_MEMBER_STATUS.KICKED]: "Kicked",
        [GROUP_MEMBER_STATUS.LEFT]: "Left",
        [GROUP_MEMBER_STATUS.PENDING]: "Pending",
        [GROUP_MEMBER_STATUS.READ_ONLY]: "Read-only",
    },
    [LOCALE.ZH]: {
        [GROUP_MEMBER_STATUS.BANNED]: "已封禁",
        [GROUP_MEMBER_STATUS.INVITED]: "已邀请",
        [GROUP_MEMBER_STATUS.JOINED]: "已加入",
        [GROUP_MEMBER_STATUS.KICKED]: "已被移出",
        [GROUP_MEMBER_STATUS.LEFT]: "已退出",
        [GROUP_MEMBER_STATUS.PENDING]: "待审核",
        [GROUP_MEMBER_STATUS.READ_ONLY]: "只读",
    },
    [LOCALE.JP]: {
        [GROUP_MEMBER_STATUS.BANNED]: "禁止",
        [GROUP_MEMBER_STATUS.INVITED]: "招待済み",
        [GROUP_MEMBER_STATUS.JOINED]: "加入済み",
        [GROUP_MEMBER_STATUS.KICKED]: "強制退会",
        [GROUP_MEMBER_STATUS.LEFT]: "退会済み",
        [GROUP_MEMBER_STATUS.PENDING]: "承認待ち",
        [GROUP_MEMBER_STATUS.READ_ONLY]: "読み取り専用",
    },
};


type GroupMembersHeaderText = {
    memberTypeText: Record<GroupMemberTypes, string>;
    memberCount: {
        total: string;
        unit: string;
    };
};

export const GROUP_MEMBERS_LIST_HEADER_TEXT: Record<LocaleType, GroupMembersHeaderText> = {
    [LOCALE.KR]: {
        memberTypeText: GROUP_MEMBER_TYPE_TEXT.KR,
        memberCount: {
            total: "총",
            unit: "명"
        },
    },
    [LOCALE.EN]: {
        memberTypeText: GROUP_MEMBER_TYPE_TEXT.EN,
        memberCount: {
            total: "Total",
            unit: ""
        },
    },
    [LOCALE.ZH]: {
        memberTypeText: GROUP_MEMBER_TYPE_TEXT.ZH,
        memberCount: {
            total: "共",
            unit: "人",
        },
    },
    [LOCALE.JP]: {
        memberTypeText: GROUP_MEMBER_TYPE_TEXT.JP,
        memberCount: {
            total: "合計",
            unit: "人",
        },
    },
};

export const GROUP_MEMBERS_LIST_REMOVE_BUTTON_TITLE: Record<LocaleType, string> = {
    [LOCALE.KR]: "삭제",
    [LOCALE.EN]: "Delete",
    [LOCALE.ZH]: "删除",
    [LOCALE.JP]: "削除",
};