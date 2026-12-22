import type { ReactNode } from "react";

import { LOCALE } from "../locale/locale";
import { PLANS } from "../plan/planType";

import { CHANGE_NAME_TYPE, GROUP_FORM_TYPE, SELECT_PLAN_ID_TYPE } from "./form";
import { GROUP_VISIBILITY_TYPE } from "./group";

import type { LocaleType } from "../locale/locale";
import type { PlanTypeIds } from "../plan/planType";

import type { GroupBasicFormChangeNameTypes, GroupBasicFormSelectPlanIdTypes, GroupFormBasicPlanBenefitType, GroupFormTypes } from "./form";
import type { GroupVisibilityTypes } from "./group";
import type { GroupMemberType } from "./member";

export const GROUP_CREATE_HEADER_TITLES: Record<LocaleType, string> = {
    [LOCALE.KR]: "그룹 생성",
    [LOCALE.EN]: "Create Group",
    [LOCALE.JP]: "グループ作成",
    [LOCALE.ZH]: "创建群组",
};

export type GroupCreateFlowStepTypes = 0 | 1 | 2 | 3 | 4;

export const GroupCreateFlowStepByFormType: Record<GroupFormTypes, GroupCreateFlowStepTypes> = {
    [GROUP_FORM_TYPE.BASIC]: 0,
    [GROUP_FORM_TYPE.EMBLEM]: 1,
    [GROUP_FORM_TYPE.MEMBERS]: 2,
    [GROUP_FORM_TYPE.REVIEW]: 3,
    [GROUP_FORM_TYPE.RESULT]: 4,
};

export const GroupFormTypeByCreateFlowStep: Record<GroupCreateFlowStepTypes, GroupFormTypes> = {
    0: GROUP_FORM_TYPE.BASIC,
    1: GROUP_FORM_TYPE.EMBLEM,
    2: GROUP_FORM_TYPE.MEMBERS,
    3: GROUP_FORM_TYPE.REVIEW,
    4: GROUP_FORM_TYPE.RESULT,
};

export type GroupCreateFlowStepState = {
    previous?: GroupCreateFlowStepTypes;
    current: GroupCreateFlowStepTypes;
    next?: GroupCreateFlowStepTypes;
};

export type GroupCreateFlowContextType = {
    steps: GroupCreateFlowStepState;
    nextStep: () => void;
    previousStep: () => void;
};

export const GROUP_CREATE_STEP_BUTTON_TYPE = {
    NEXT: "NEXT",
    PREVIOUS: "PREVIOUS",
    LOBBY: "LOBBY",
    SUBMIT: "SUBMIT"
} as const;

export type GroupCreateStepButtonTypes = keyof typeof GROUP_CREATE_STEP_BUTTON_TYPE;

export type GroupCreateBasicNameFormData = {
    changeNameType: GroupBasicFormChangeNameTypes;
    value: string;
};

export type GroupCreateBasicPlanIdFormData = {
    selectType: GroupBasicFormSelectPlanIdTypes;
    value: PlanTypeIds;
    planBenefits: GroupFormBasicPlanBenefitType[];
};

export type GroupCreateBasicVisibilityTypeFormData = {
    value: GroupVisibilityTypes;
    visibilityTypeList: GroupVisibilityTypes[];
};

export type GroupCreateBasicFormData = {
    fullName: GroupCreateBasicNameFormData;
    shortName: GroupCreateBasicNameFormData;
    maxOwnedGroupMemberPlanId: GroupCreateBasicPlanIdFormData;
    maxSubLeaderPlanId: GroupCreateBasicPlanIdFormData;
    visibilityType: GroupCreateBasicVisibilityTypeFormData;
};

export type GroupCreateMembersFormData = GroupMemberType[];

export type GroupCreateEmblemFormData = 
    {
        type: "normal";
        id: string;
    }|
    {
        type: "custom";
        file: File;
    };

export type GroupCreateFormData = {
    [GROUP_FORM_TYPE.BASIC]: GroupCreateBasicFormData;
    [GROUP_FORM_TYPE.EMBLEM]: GroupCreateEmblemFormData;
    [GROUP_FORM_TYPE.MEMBERS]: GroupCreateMembersFormData;
};

export const DEFAULT_GROUP_CREATE_FORM_DATA: GroupCreateFormData = {
    [GROUP_FORM_TYPE.BASIC]: {
        fullName: {
            changeNameType: CHANGE_NAME_TYPE.FULL_NAME,
            value: "",
        },
        shortName: {
            changeNameType: CHANGE_NAME_TYPE.SHORT_NAME,
            value: "",
        },
        maxOwnedGroupMemberPlanId: {
            selectType: SELECT_PLAN_ID_TYPE.MAX_OWNED_GROUP_MEMBER,
            value: PLANS.FREE,
            planBenefits: [],
        },
        maxSubLeaderPlanId: {
            selectType: SELECT_PLAN_ID_TYPE.MAX_SUB_LEADER,
            value: PLANS.FREE,
            planBenefits: [],
        },
        visibilityType: {
            value: GROUP_VISIBILITY_TYPE.PUBLIC,
            visibilityTypeList: [],
        },
    },
    [GROUP_FORM_TYPE.EMBLEM]: {
        type: "normal",
        id: "bg-01@_@icon-16"
    },
    [GROUP_FORM_TYPE.MEMBERS]: [],
};

export type GroupCreateFormContextType = {
    FormComponent: ReactNode | null;
    formData: GroupCreateFormData;
    submit: () => Promise<void>;
    isValidFormData: boolean;
    setHasReachedLastArticle: () => void;
    confirm: (isConfired: boolean) => void;
};

export const GROUP_CREATE_STEP_BUTTON_TITLE = {
    [LOCALE.KR]: {
        [GROUP_CREATE_STEP_BUTTON_TYPE.NEXT]: {
            [GROUP_FORM_TYPE.BASIC]: "엠블럼 설정",
            [GROUP_FORM_TYPE.EMBLEM]: "그룹원 설정",
            [GROUP_FORM_TYPE.MEMBERS]: "설정 확인",
            [GROUP_FORM_TYPE.REVIEW]: "그룹 생성",
            [GROUP_FORM_TYPE.RESULT]: "로비 이동"
        },
        [GROUP_CREATE_STEP_BUTTON_TYPE.PREVIOUS]: {
            [GROUP_FORM_TYPE.BASIC]: "로비 이동",
            [GROUP_FORM_TYPE.EMBLEM]: "기본 설정",
            [GROUP_FORM_TYPE.MEMBERS]: "엠블럼 설정",
            [GROUP_FORM_TYPE.REVIEW]: "그룹원 설정",
            [GROUP_FORM_TYPE.RESULT]: "설정 확인"
        },
        [GROUP_CREATE_STEP_BUTTON_TYPE.LOBBY]: "로비 이동",
        [GROUP_CREATE_STEP_BUTTON_TYPE.SUBMIT]: "그룹 생성",
    },
    [LOCALE.EN]: {
        [GROUP_CREATE_STEP_BUTTON_TYPE.NEXT]: {
            [GROUP_FORM_TYPE.BASIC]: "Emblem",
            [GROUP_FORM_TYPE.EMBLEM]: "Members",
            [GROUP_FORM_TYPE.MEMBERS]: "Review",
            [GROUP_FORM_TYPE.REVIEW]: "Create Group",
            [GROUP_FORM_TYPE.RESULT]: "Lobby"
        },
        [GROUP_CREATE_STEP_BUTTON_TYPE.PREVIOUS]: {
            [GROUP_FORM_TYPE.BASIC]: "Lobby",
            [GROUP_FORM_TYPE.EMBLEM]: "Basic",
            [GROUP_FORM_TYPE.MEMBERS]: "Emblem",
            [GROUP_FORM_TYPE.REVIEW]: "Members",
            [GROUP_FORM_TYPE.RESULT]: "Review"
        },
        [GROUP_CREATE_STEP_BUTTON_TYPE.LOBBY]: "Lobby",
        [GROUP_CREATE_STEP_BUTTON_TYPE.SUBMIT]: "Create Group",
    },
    [LOCALE.ZH]: {
        [GROUP_CREATE_STEP_BUTTON_TYPE.NEXT]: {
            [GROUP_FORM_TYPE.BASIC]: "徽章",
            [GROUP_FORM_TYPE.EMBLEM]: "成员",
            [GROUP_FORM_TYPE.MEMBERS]: "确认",
            [GROUP_FORM_TYPE.REVIEW]: "创建群组",
            [GROUP_FORM_TYPE.RESULT]: "大厅"
        },
        [GROUP_CREATE_STEP_BUTTON_TYPE.PREVIOUS]: {
            [GROUP_FORM_TYPE.BASIC]: "大厅",
            [GROUP_FORM_TYPE.EMBLEM]: "基本设置",
            [GROUP_FORM_TYPE.MEMBERS]: "徽章",
            [GROUP_FORM_TYPE.REVIEW]: "成员",
            [GROUP_FORM_TYPE.RESULT]: "确认"
        },
        [GROUP_CREATE_STEP_BUTTON_TYPE.LOBBY]: "大厅",
        [GROUP_CREATE_STEP_BUTTON_TYPE.SUBMIT]: "创建群组",
    },
    [LOCALE.JP]: {
        [GROUP_CREATE_STEP_BUTTON_TYPE.NEXT]: {
            [GROUP_FORM_TYPE.BASIC]: "エンブレム",
            [GROUP_FORM_TYPE.EMBLEM]: "メンバー",
            [GROUP_FORM_TYPE.MEMBERS]: "確認",
            [GROUP_FORM_TYPE.REVIEW]: "グループ作成",
            [GROUP_FORM_TYPE.RESULT]: "ロビー"
        },
        [GROUP_CREATE_STEP_BUTTON_TYPE.PREVIOUS]: {
            [GROUP_FORM_TYPE.BASIC]: "ロビー",
            [GROUP_FORM_TYPE.EMBLEM]: "基本設定",
            [GROUP_FORM_TYPE.MEMBERS]: "エンブレム",
            [GROUP_FORM_TYPE.REVIEW]: "メンバー",
            [GROUP_FORM_TYPE.RESULT]: "確認"
        },
        [GROUP_CREATE_STEP_BUTTON_TYPE.LOBBY]: "ロビー",
        [GROUP_CREATE_STEP_BUTTON_TYPE.SUBMIT]: "グループ作成",
    },
} as const;


export const GROUP_CREATE_CONFIRM_TEXT: Record<LocaleType, string> = {
    [LOCALE.KR]: "그룹을 생성하시겠습니까?",
    [LOCALE.EN]: "Would you like to create the group?",
    [LOCALE.ZH]: "确定要创建群组吗？",
    [LOCALE.JP]: "グループを作成しますか？",
};

type GroupCreateResultButtonText = {
    lobby: string;
    calendar: string;
};

type GroupCreateResultPageText = {
    header: string;
    button: GroupCreateResultButtonText;
};

export const GROUP_CREATE_RESULT_PAGE_TEXT: Record<LocaleType, GroupCreateResultPageText> = {
    [LOCALE.KR]: {
        header: "그룹이 생성되었습니다.",
        button: {
            lobby: GROUP_CREATE_STEP_BUTTON_TITLE[LOCALE.KR].LOBBY,
            calendar: "캘린더로 이동",
        },
    },
    [LOCALE.EN]: {
        header: "Group Created Successfully!",
        button: {
            lobby: GROUP_CREATE_STEP_BUTTON_TITLE[LOCALE.EN].LOBBY,
            calendar: "Go to Calendar",
        },
    },
    [LOCALE.ZH]: {
        header: "群组创建成功！",
        button: {
            lobby: GROUP_CREATE_STEP_BUTTON_TITLE[LOCALE.ZH].LOBBY,
            calendar: "前往日历",
        },
    },
    [LOCALE.JP]: {
        header: "グループを作成しました！",
        button: {
            lobby: GROUP_CREATE_STEP_BUTTON_TITLE[LOCALE.JP].LOBBY,
            calendar: "カレンダーへ",
        },
    }
};