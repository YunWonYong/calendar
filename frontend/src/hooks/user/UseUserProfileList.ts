import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { consoleLogger } from "@/analytics/logger/console";
import { ERROR_MOTION_TYPE } from "@/domains/server/useServerAPIType";
import { NICKNAME_MAX_LEN, NICKNAME_MIN_LEN, TAG_MAX_LEN, TAG_MIN_LEN } from "@/domains/user/userType";
import { INVALID_ERROR_MESSAGE_TYPES } from "@/lib/validation/errorMessage";
import { hasEmoji, hasInvalidSpecialCharacterStrict, isBlank, isNullOrUndefined, isNumberText, isOutsideLength } from "@/lib/validation/validation";
import { searchUsers } from "@/server/api";

import useServerApi from "../server/UseServerAPI";

import type { UseServerApiParamType } from "@/domains/server/useServerAPIType";
import type { UserProfileType, UsersResponseBody } from "@/domains/user/userType";
import type { InvalidErrorMessageType } from "@/lib/validation/errorMessage";

const SEARCH_EXECUTION_MODE = {
    NONE: "none",
    IMMEDIATE: "immediate",
    DEBOUNCE: "debounce",
} as const;

type SearchExecutionMode = typeof SEARCH_EXECUTION_MODE[keyof typeof SEARCH_EXECUTION_MODE];

const SEARCH_DEBOUNCE_MS = 2_000;

type UserProfileListState = {
    searchValue: string;
    page: number;
    hasNext: boolean;
    limit: number;
    // [TODO] errorCode, errorMessage 정의.
    searchValueErrorCode?: InvalidErrorMessageType | string;
    searchType: "tag" | "nickname",
    list: UserProfileType[];
    empty: boolean;
    // [TODO] errorCode, errorMessage 정의.
    searchApiErrorCode?: string;
    searchExecutionMode: SearchExecutionMode;
};

const TAG_REGEX = new RegExp(`^[A-Za-z0-9]{${TAG_MIN_LEN},${TAG_MAX_LEN}}$`);

const validationTag = (searchValue: string) => {
    const tag = searchValue.slice(1);

    if (isNullOrUndefined(tag) || isBlank(tag)) {
        return INVALID_ERROR_MESSAGE_TYPES.EMPTY;
    }

    if (isOutsideLength(tag, TAG_MIN_LEN, TAG_MAX_LEN)) {
        return INVALID_ERROR_MESSAGE_TYPES.OUTSIDE_LENGTH;
    }

    if (!TAG_REGEX.test(tag)) {
        return "INVALID_TAG";
    }
};

const validationNickname = (searchValue: string) => {
    if (isNullOrUndefined(searchValue) || isBlank(searchValue)) {
        return INVALID_ERROR_MESSAGE_TYPES.EMPTY;
    }

    const firstChar = searchValue.charAt(0);

    if (isNumberText(firstChar)) {
        return "INVALID_FIRST_CHAR";
    }

    if (hasEmoji(searchValue)) {
        return INVALID_ERROR_MESSAGE_TYPES.EMOJI;
    }

    if (hasInvalidSpecialCharacterStrict(searchValue)) {
        return INVALID_ERROR_MESSAGE_TYPES.SPECIAL_CHARACTER_STRICT;
    }

    if (isOutsideLength(searchValue, NICKNAME_MIN_LEN, NICKNAME_MAX_LEN)) {
        return INVALID_ERROR_MESSAGE_TYPES.OUTSIDE_LENGTH;
    }
};

const validationSearcValue = (searchValue: string) => {
    let searchType: "tag" | "nickname" = "nickname";
    let errorCode: string | undefined = undefined;

    if ("#" === searchValue.charAt(0)) {
        errorCode = validationTag(searchValue);
        searchType = "tag";
    } else {
        errorCode = validationNickname(searchValue);
    }

    return {
        searchType,
        errorCode,
        searchValue,
    };
};

const useUserProfileList = () => {
    const [state, setState] = useState<UserProfileListState>({
        limit: 20,
        hasNext: false,
        page: 0,
        searchValue: "",
        searchType: "nickname",
        empty: true,
        list: [],
        searchExecutionMode: SEARCH_EXECUTION_MODE.NONE,
    });

    const isFetchingRef = useRef(false);
    const reservationSearchTicker = useRef<NodeJS.Timeout>(undefined);
    useEffect(() => {
        return () => {
            if (reservationSearchTicker.current) {
                clearTimeout(reservationSearchTicker.current);
                reservationSearchTicker.current = undefined;
            }
        };
    }, []);

    const changeSearchValue = useCallback((searchValue: string) => {
        consoleLogger.debug("changeSearchValue\n\t", searchValue);

        if (isFetchingRef.current) {
            return;
        }

        setState((old) => {
            const validationResult = validationSearcValue(searchValue);
            
            consoleLogger.debug("changeSearchValue > validationSearcValue\n\t", validationResult);
            
            const isReservationSearch = isNullOrUndefined(validationResult.errorCode);
            return {
                ...old,
                page: 0,
                empty: old.list.length === 0 || searchValue.length < 2,
                hasNext: false,
                list: [],
                searchApiErrorCode: undefined,
                searchExecutionMode: isReservationSearch
                    ? SEARCH_EXECUTION_MODE.DEBOUNCE
                    : SEARCH_EXECUTION_MODE.NONE,
                ...validationResult,
            };
        });
    }, []);

    const changeLimit = useCallback((limit: number) => {
        if (isFetchingRef.current) {
            return;
        }

        if (isNullOrUndefined(limit) || limit > 100 || limit < 1) {
            setState((old) => {
                return {
                    ...old,
                    searchValueErrorCode: "INVALID_LIMIT_VALUE"
                };
            });
            return;
        }

        
        setState((old) => {
            return {
                ...old,
                limit,
                page: 0,
                hasNext: false,
                empty: true,
                list: [],
                searchApiErrorCode: undefined,
                searchValueErrorCode: undefined,
                searchExecutionMode: SEARCH_EXECUTION_MODE.IMMEDIATE,
            };
        });
    }, []);

    const nextPage = useCallback(() => {
        if (isFetchingRef.current) {
            return;
        }

        setState(old => {
            if (old.hasNext && isNullOrUndefined(old.searchApiErrorCode) && isNullOrUndefined(old.searchValueErrorCode)) {
                return {
                    ...old,
                    page: old.page + 1,
                    searchExecutionMode: SEARCH_EXECUTION_MODE.IMMEDIATE,
                };
            }

            return old;
        });
    }, []);


    const serverApiParams = useMemo<UseServerApiParamType<UsersResponseBody>>(() => {
        return {
            api: async (otps) => {
                if (state.searchValueErrorCode) {
                    return {
                        errorCode: state.searchValueErrorCode
                            ? state.searchValueErrorCode
                            : "INVALID_SEARCH_VALUE",
                    };
                }

                return await searchUsers(
                    {
                        searchValue: state.searchValue, 
                        searchType: state.searchType,
                        page: state.page,
                        limit: state.limit,
                    },
                    otps,
                );
            },
            errorMotionType: ERROR_MOTION_TYPE.CUSTOM,
            timeoutMs: 5_000,
        };
    }, [state.searchValue, state.searchType, state.page, state.limit, state.searchValueErrorCode]);

    const { call, isFetch } = useServerApi(serverApiParams);

    const executeSearch = useCallback(async () => {
        if (isFetchingRef.current || state.searchValueErrorCode) {
            return;
        }
        
        const validationResult = validationSearcValue(state.searchValue);

        if (validationResult.errorCode) {
            setState((old) => {
                return {
                    ...old,
                    ...validationResult,
                    searchExecutionMode: SEARCH_EXECUTION_MODE.NONE
                };
            });
            return;
        }

        isFetchingRef.current = true;
        
        try {
            const response = await call();
            
            if (response.isError) {
                setState((old) => {
                    return {
                        ...old,
                        page: 0,
                        empty: true,
                        hasNext: false,
                        list: [],
                        searchApiErrorCode : response.data.errorCode,
                        isFetch: false,
                        searchExecutionMode: SEARCH_EXECUTION_MODE.NONE
                    };
                });
                return;
            }
    
            if (response.isSuccess) {
                const { data: { empty, hasNext, list } } = response;
                setState((old) => ({
                    ...old,
                    empty,
                    hasNext,
                    list: old.page === 0
                        ? list
                        : [...old.list, ...list],
                    searchApiErrorCode: undefined,
                    isFetch: false,
                    searchExecutionMode: SEARCH_EXECUTION_MODE.NONE
                }));
            }
        } finally {
            isFetchingRef.current = false;

            if (reservationSearchTicker.current) {
                clearTimeout(reservationSearchTicker.current);
                reservationSearchTicker.current = undefined;
            }
        }
    }, [call, state.searchValue, state.searchValueErrorCode]);

    const resetPage = useCallback(async () => {
        if (isFetchingRef.current) {
            return;
        }

        setState(old => {
            return {
                ...old,
                list: [],
                empty: true,
                hasNext: false,
                page: 0,
                searchExecutionMode: SEARCH_EXECUTION_MODE.IMMEDIATE
            };
        });
    }, []);

    useEffect(() => {
        if (isFetch) {
            return;
        }

        if (reservationSearchTicker.current) {
            clearTimeout(reservationSearchTicker.current);
            reservationSearchTicker.current = undefined;
        }

        if (state.searchExecutionMode !== SEARCH_EXECUTION_MODE.NONE) {
            if (state.searchExecutionMode === SEARCH_EXECUTION_MODE.IMMEDIATE) {
                executeSearch();
                return;
            }

            reservationSearchTicker.current = setTimeout(() => {
                reservationSearchTicker.current = undefined;
                setState((old) => ({ ...old, searchExecutionMode: SEARCH_EXECUTION_MODE.NONE, }));
                executeSearch();
            }, SEARCH_DEBOUNCE_MS);
        }
    }, [executeSearch, isFetch, state.searchExecutionMode]);

    consoleLogger.debug("UseUserProfileList\n\t", state);
    return {
        page: state.page,
        searchValue: state.searchValue,
        hasNext: state.hasNext,
        errorCode: state.searchValueErrorCode,
        searchType: state.searchType,
        list: state.list,
        empty: state.empty,
        searchApiErrorCode: state.searchApiErrorCode,
        isSearchScheduled: state.searchExecutionMode !== SEARCH_EXECUTION_MODE.NONE,
        isFetch,
        handlers: {
            search: executeSearch,
            resetPage,
            nextPage,
            changeLimit,
            changeSearchValue,
        },
    };
};

export default useUserProfileList;