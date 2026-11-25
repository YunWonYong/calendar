import { LOCALE } from "../locale/locale";
import { API_TIMEOUT_ERROR_CODE } from "../server/serverType";

import type { LocaleType } from "../locale/locale";

export const USER_PROFILE_SEARCH_ERROR_CODE = {
    EMPTY: "EMPTY",
    INVALID_REQUEST: "INVALID_REQUEST",
    RETRY_LATER: "RETRY_LATER",
    [API_TIMEOUT_ERROR_CODE]: API_TIMEOUT_ERROR_CODE,
} as const;

export type UserProfileSearchErrorCode = 
    typeof USER_PROFILE_SEARCH_ERROR_CODE[keyof typeof USER_PROFILE_SEARCH_ERROR_CODE];

export const getUserProfileSearchErrorCode = (value?: string) => {
    if (value && Object.hasOwn(USER_PROFILE_SEARCH_ERROR_CODE, value)) {
        return value as UserProfileSearchErrorCode;
    }

    return USER_PROFILE_SEARCH_ERROR_CODE.RETRY_LATER;
};

export const USER_PROFILE_SEARCH_ERROR_MESSAGE: Record<LocaleType, Record<UserProfileSearchErrorCode, string>> = {
    [LOCALE.KR]: {
        [USER_PROFILE_SEARCH_ERROR_CODE.EMPTY]: "검색 결과가 없습니다.",
        [USER_PROFILE_SEARCH_ERROR_CODE.RETRY_LATER]: "일시적인 오류가 발생했습니다.\n잠시 후 다시 시도해주세요.",
        [USER_PROFILE_SEARCH_ERROR_CODE.INVALID_REQUEST]: "검색어를 확인해주세요.",
        [USER_PROFILE_SEARCH_ERROR_CODE[API_TIMEOUT_ERROR_CODE]]: "검색 요청 시간이 초과되어 취소되었습니다.\n잠시 후 다시 시도해주세요.",
    },
    [LOCALE.EN]: {
        [USER_PROFILE_SEARCH_ERROR_CODE.EMPTY]: "No search results found.",
        [USER_PROFILE_SEARCH_ERROR_CODE.RETRY_LATER]: "A temporary error occurred.\nPlease try again later.",
        [USER_PROFILE_SEARCH_ERROR_CODE.INVALID_REQUEST]: "Please check your search term.",
        [USER_PROFILE_SEARCH_ERROR_CODE[API_TIMEOUT_ERROR_CODE]]: "The search request timed out and was canceled.\nPlease try again later.",
    },
    [LOCALE.ZH]: {
        [USER_PROFILE_SEARCH_ERROR_CODE.EMPTY]: "没有找到搜索结果。",
        [USER_PROFILE_SEARCH_ERROR_CODE.RETRY_LATER]: "发生了暂时性错误。\n请稍后重试。",
        [USER_PROFILE_SEARCH_ERROR_CODE.INVALID_REQUEST]: "请检查搜索关键词。",
        [USER_PROFILE_SEARCH_ERROR_CODE[API_TIMEOUT_ERROR_CODE]]: "搜索请求超时，已取消。\n请稍后重试。",
    },
    [LOCALE.JP]: {
        [USER_PROFILE_SEARCH_ERROR_CODE.EMPTY]: "検索結果がありません。",
        [USER_PROFILE_SEARCH_ERROR_CODE.RETRY_LATER]: "一時的なエラーが発生しました。\nしばらくしてからもう一度お試しください。",
        [USER_PROFILE_SEARCH_ERROR_CODE.INVALID_REQUEST]: "検索キーワードを確認してください。",
        [USER_PROFILE_SEARCH_ERROR_CODE[API_TIMEOUT_ERROR_CODE]]: "検索リクエストがタイムアウトしたため、キャンセルされました。\nしばらくしてからもう一度お試しください。",
    },
};