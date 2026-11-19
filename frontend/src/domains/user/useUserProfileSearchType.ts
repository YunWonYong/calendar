import type { InvalidErrorMessageType } from "@/lib/validation/errorMessage";

import type { UserProfileType } from "./userType";

export const SEARCH_EXECUTION_MODE = {
    NONE: "none",
    IMMEDIATE: "immediate",
    DEBOUNCE: "debounce",
} as const;

export type SearchExecutionMode = typeof SEARCH_EXECUTION_MODE[keyof typeof SEARCH_EXECUTION_MODE];

export const SEARCH_DEBOUNCE_MS = 300;

export const USER_PROFILE_SEARCH_TYPE = {
    TAG: "tag",
    NICKNAME: "nickname"
} as const;

export type UserProfileSearchType = typeof USER_PROFILE_SEARCH_TYPE[keyof typeof USER_PROFILE_SEARCH_TYPE];

export type UserProfileSearchInfo = {
    searchValue: string;
    searchValueErrorCode?: InvalidErrorMessageType;
    searchType: UserProfileSearchType;
    searchValueMinLen: number;
    searchValueMaxLen: number;
};

export type UserProfileSearchAPIInfo = {
    // [TODO] errorCode, errorMessage 정의.
    searchApiErrorCode?: string;
    searchExecutionMode: SearchExecutionMode;
};

export type UserProfileListState = {
    list: UserProfileType[];
} & UserProfileSearchInfo & UserProfileSearchAPIInfo;