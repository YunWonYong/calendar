import type { InvalidErrorMessageType } from "@/lib/validation/errorMessage";

import type { UserProfileType } from "./userType";
import type { UserProfileSearchErrorCode } from "./useUserProfileSearchError";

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

export type UserProfileSearchData = {
    searchValue: string;
    searchValueErrorCode?: InvalidErrorMessageType;
    searchType: UserProfileSearchType;
    searchValueMinLen: number;
    searchValueMaxLen: number;
};

export type UserProfileSearchAPIData = {
    hasExecutedSearch: boolean;
    searchApiErrorCode?: UserProfileSearchErrorCode;
    searchExecutionMode: SearchExecutionMode;
};

export type UserProfileListState = {
    list: UserProfileType[];
} & UserProfileSearchData & UserProfileSearchAPIData;


export type UserProfilePagingInfo = {
    page: number;
    hasNext: boolean;
    handlers: {
        nextPage: () => void;
    };
};

export type UserProfileSearchInfo = {
    handlers: {
        resetPage: () => void;
        executeSearch: () => Promise<void>;
        changeSearchValue: (searchValue: string) => void;
    };
    
} & UserProfileSearchData;

export type UserProfileSearchApiInfo = {
    list: UserProfileType[];
    isFetching: boolean;
    isEmpty: boolean;
    isSearchScheduled: boolean;
} & UserProfileSearchAPIData;

export type UseUserProfileListValue = {
    pagingInfo: UserProfilePagingInfo;
    searchInfo: UserProfileSearchInfo;
    searchApiInfo: UserProfileSearchApiInfo;
};