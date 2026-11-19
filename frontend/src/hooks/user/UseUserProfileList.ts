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
import usePagination from "../server/UsePagination";

const SEARCH_EXECUTION_MODE = {
    NONE: "none",
    IMMEDIATE: "immediate",
    DEBOUNCE: "debounce",
} as const;

type SearchExecutionMode = typeof SEARCH_EXECUTION_MODE[keyof typeof SEARCH_EXECUTION_MODE];

const SEARCH_DEBOUNCE_MS = 300;

type UserProfileSearchInfo = {
    searchValue: string;
    // [TODO] errorCode, errorMessage 정의.
    searchValueErrorCode?: InvalidErrorMessageType | string;
    searchType: "tag" | "nickname";
};

type UserProfileSearchAPIInfo = {
    // [TODO] errorCode, errorMessage 정의.
    searchApiErrorCode?: string;
    searchExecutionMode: SearchExecutionMode;
};

type UserProfileListState = {
    list: UserProfileType[];
} & UserProfileSearchInfo & UserProfileSearchAPIInfo;

const TAG_REGEX = new RegExp(`^[A-Za-z0-9]{${TAG_MIN_LEN},${TAG_MAX_LEN}}$`);

const validateTag = (searchValue: string) => {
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

const validateNickname = (searchValue: string) => {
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

const validateSearchValue = (searchValue: string): UserProfileSearchInfo => {
    let searchType: "tag" | "nickname" = "nickname";
    let errorCode: string | undefined = undefined;

    if ("#" === searchValue.charAt(0)) {
        errorCode = validateTag(searchValue);
        searchType = "tag";
    } else {
        errorCode = validateNickname(searchValue);
    }

    return {
        searchType,
        searchValueErrorCode: errorCode,
        searchValue,
    };
};

const useUserProfileList = () => {
    const { handlers, hasNext, limit, page } = usePagination();
    const [state, setState] = useState<UserProfileListState>({
        list: [],
        searchValue: "",
        searchType: "nickname",
        searchExecutionMode: SEARCH_EXECUTION_MODE.NONE,
    });

    const isFetchingRef = useRef(false);
    const searchDebounceTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
    useEffect(() => {
        return () => {
            if (searchDebounceTimer.current) {
                clearTimeout(searchDebounceTimer.current);
                searchDebounceTimer.current = undefined;
            }
        };
    }, []);

    const changeSearchValue = useCallback((searchValue: string) => {
        consoleLogger.debug("changeSearchValue\n\t", searchValue);

        if (isFetchingRef.current) {
            return;
        }

        const validationResult = validateSearchValue(searchValue);
        consoleLogger.debug("changeSearchValue > validationSearcValue\n\t", validationResult);
            
        handlers.resetPage();
        setState((old) => ({
            ...old,
            list: [],
            searchApiErrorCode: undefined,
            searchExecutionMode: validationResult.searchValueErrorCode
                ? SEARCH_EXECUTION_MODE.NONE
                : SEARCH_EXECUTION_MODE.DEBOUNCE,
            ...validationResult,
        }));
    }, [handlers.resetPage]);

    const changeLimit = useCallback((limit: number) => {
        if (isFetchingRef.current) {
            return;
        }
        
        if (handlers.changeLimit(limit)) {
            setState((old) => {
                return {
                    ...old,
                    list: [],
                    searchApiErrorCode: undefined,
                    searchExecutionMode: SEARCH_EXECUTION_MODE.IMMEDIATE,
                };
            });
        }
    }, [handlers.changeLimit]);

    const nextPage = useCallback(() => {
        if (
            isFetchingRef.current ||
            !hasNext ||
            state.searchApiErrorCode ||
            state.searchValueErrorCode
        ) {
            return;
        }
        
        handlers.nextPage();
        
        setState(old => ({
            ...old,
            searchExecutionMode: SEARCH_EXECUTION_MODE.IMMEDIATE,
        }));

    }, [handlers.nextPage, hasNext, state.searchApiErrorCode, state.searchValueErrorCode]);

    const resetPage = useCallback(async () => {
        if (isFetchingRef.current) {
            return;
        }

        handlers.resetPage();
        setState(old => {
            return {
                ...old,
                list: [],
                searchApiErrorCode: undefined, 
                searchExecutionMode: SEARCH_EXECUTION_MODE.IMMEDIATE
            };
        });
    }, [handlers.resetPage]);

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
                        page: page,
                        limit: limit,
                    },
                    otps,
                );
            },
            errorMotionType: ERROR_MOTION_TYPE.CUSTOM,
            timeoutMs: 5_000,
        };
    }, [state.searchValue, state.searchType, limit, page, state.searchValueErrorCode]);

    const { call, isFetch } = useServerApi(serverApiParams);

    const executeSearch = useCallback(async () => {
        if (isFetchingRef.current || state.searchValueErrorCode) {
            return;
        }
        
        const validationResult = validateSearchValue(state.searchValue);

        if (validationResult.searchValueErrorCode) {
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
                        list: page === 0? []: old.list,
                        searchApiErrorCode : response.data.errorCode,
                        searchExecutionMode: SEARCH_EXECUTION_MODE.NONE
                    };
                });
                return;
            }
    
            if (response.isSuccess) {
                const { data: { hasNext, list } } = response;
                handlers.updateHasNext(hasNext);
                setState((old) => {
                    const userProfileList = page === 0
                        ? list
                        : [...old.list, ...list];

                    return {
                        ...old,
                        list: userProfileList,
                        searchApiErrorCode: undefined,
                        searchExecutionMode: SEARCH_EXECUTION_MODE.NONE
                    };
                });
            }
        } finally {
            isFetchingRef.current = false;

            if (searchDebounceTimer.current) {
                clearTimeout(searchDebounceTimer.current);
                searchDebounceTimer.current = undefined;
            }
        }
    }, [call, state.searchValue, state.searchValueErrorCode, page, handlers.updateHasNext]);

    useEffect(() => {
        if (isFetch) {
            return;
        }

        if (searchDebounceTimer.current) {
            clearTimeout(searchDebounceTimer.current);
            searchDebounceTimer.current = undefined;
        }

        if (state.searchExecutionMode !== SEARCH_EXECUTION_MODE.NONE) {
            if (state.searchExecutionMode === SEARCH_EXECUTION_MODE.IMMEDIATE) {
                executeSearch();
                return;
            }

            searchDebounceTimer.current = setTimeout(() => {
                searchDebounceTimer.current = undefined;
                setState((old) => ({ ...old, searchExecutionMode: SEARCH_EXECUTION_MODE.NONE, }));
                executeSearch();
            }, SEARCH_DEBOUNCE_MS);
        }
    }, [executeSearch, isFetch, state.searchExecutionMode]);

    consoleLogger.debug("UseUserProfileList\n\t", state);
    return {
        page: page,
        searchValue: state.searchValue,
        hasNext: hasNext,
        errorCode: state.searchValueErrorCode,
        searchType: state.searchType,
        list: state.list,
        isEmpty: state.list.length === 0,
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