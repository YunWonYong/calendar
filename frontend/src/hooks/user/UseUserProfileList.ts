import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { consoleLogger } from "@/analytics/logger/console";
import { ERROR_MOTION_TYPE } from "@/domains/server/useServerAPIType";
import { NICKNAME_MAX_LEN, NICKNAME_MIN_LEN, TAG_MAX_LEN, TAG_MIN_LEN } from "@/domains/user/userType";
import { getUserProfileSearchErrorCode } from "@/domains/user/useUserProfileSearchError";
import { SEARCH_DEBOUNCE_MS, SEARCH_EXECUTION_MODE, USER_PROFILE_SEARCH_TYPE } from "@/domains/user/useUserProfileSearchType";
import { INVALID_ERROR_MESSAGE_TYPES } from "@/lib/validation/errorMessage";
import { hasEmoji, hasInvalidAlphaNumericText, hasInvalidSpecialCharacterStrict, hasWhitespace, isBlank, isEmpty, isLongerThan, isNullOrUndefined, isShorterThan, startsWithNumberText } from "@/lib/validation/validation";
import { searchUsers } from "@/server/api";

import usePagination from "../server/UsePagination";
import useServerApi from "../server/UseServerAPI";

import type { UseServerApiParamType } from "@/domains/server/useServerAPIType";
import type { UsersResponseBody } from "@/domains/user/userType";
import type { UserProfileListState, UserProfilePagingInfo, UserProfileSearchApiInfo, UserProfileSearchData, UserProfileSearchInfo, UseUserProfileListValue } from "@/domains/user/useUserProfileSearchType";
import type { InvalidErrorMessageType } from "@/lib/validation/errorMessage";

const validateTag = (searchValue: string): UserProfileSearchData => {
    const tag = searchValue.slice(1);
    let errorCode: InvalidErrorMessageType | undefined = undefined;

    const result: UserProfileSearchData = {
        searchValue,
        searchType: USER_PROFILE_SEARCH_TYPE.TAG,
        searchValueErrorCode: undefined,
        searchValueMinLen: TAG_MIN_LEN,
        searchValueMaxLen: TAG_MAX_LEN
    };

    if (isEmpty(tag)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.EMPTY;
    } else if (hasWhitespace(tag)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.WHITESPACE;
    } else if (hasInvalidAlphaNumericText(tag)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.INVALID_ALPHANUMERIC;
    } else if (isShorterThan(tag, TAG_MIN_LEN)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.SHORTER_THAN;
    } else if (isLongerThan(tag, TAG_MAX_LEN)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.LONGER_THAN;
    }

    result.searchValueErrorCode = errorCode;
    return result;
};

const validateNickname = (searchValue: string): UserProfileSearchData => {
    let errorCode: InvalidErrorMessageType | undefined = undefined;
    const result: UserProfileSearchData = {
        searchValue,
        searchType: USER_PROFILE_SEARCH_TYPE.NICKNAME,
        searchValueErrorCode: undefined,
        searchValueMinLen: NICKNAME_MIN_LEN,
        searchValueMaxLen: NICKNAME_MAX_LEN
    };
    
    if (isNullOrUndefined(searchValue) || isBlank(searchValue)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.EMPTY;
    } else if (startsWithNumberText(searchValue)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.FIRST_CHAR_NUMBER;
    } else if (hasEmoji(searchValue)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.EMOJI;
    } else if (hasInvalidSpecialCharacterStrict(searchValue)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.INVALID_SPECIAL_CHARACTER_STRICT;
    } else if (hasWhitespace(searchValue)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.WHITESPACE;
    } else if (isShorterThan(searchValue, NICKNAME_MIN_LEN)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.SHORTER_THAN;
    } else if (isLongerThan(searchValue, NICKNAME_MAX_LEN)) {
        errorCode = INVALID_ERROR_MESSAGE_TYPES.LONGER_THAN;
    }

    result.searchValueErrorCode = errorCode;
    return result;
    
};

const validateSearchValue = (searchValue: string): UserProfileSearchData => {
    if ("#" === searchValue.charAt(0)) {
        return validateTag(searchValue);
    }
    
    return validateNickname(searchValue);
};

const useUserProfileList = () => {
    const { handlers, hasNext, limit, page } = usePagination();
    const [state, setState] = useState<UserProfileListState>({
        list: [],
        searchValue: "",
        searchType: "nickname",
        searchExecutionMode: SEARCH_EXECUTION_MODE.NONE,
        searchValueMinLen: NICKNAME_MIN_LEN,
        searchValueMaxLen: NICKNAME_MAX_LEN,
        hasExecutedSearch: false,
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
            hasExecutedSearch: false,
        }));
    }, [handlers.resetPage]);

    // const changeLimit = useCallback((limit: number) => {
    //     if (isFetchingRef.current) {
    //         return;
    //     }
        
    //     if (handlers.changeLimit(limit)) {
    //         setState((old) => {
    //             return {
    //                 ...old,
    //                 list: [],
    //                 searchApiErrorCode: undefined,
    //                 searchExecutionMode: SEARCH_EXECUTION_MODE.IMMEDIATE,
    //             };
    //         });
    //     }
    // }, [handlers.changeLimit]);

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

    const resetPage = useCallback(() => {
        if (isFetchingRef.current) {
            return;
        }

        handlers.resetPage();
        setState(old => {
            return {
                ...old,
                list: [],
                searchApiErrorCode: undefined, 
                searchExecutionMode: SEARCH_EXECUTION_MODE.IMMEDIATE,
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

                const params = {
                    searchValue: state.searchValue, 
                    searchType: state.searchType,
                    page: page,
                    limit: limit,
                };

                if (state.searchType === USER_PROFILE_SEARCH_TYPE.TAG) {
                    params.searchValue = params.searchValue.substring(1);
                }

                consoleLogger.debug("searchUsers params: ", params);
                return await searchUsers(
                    params,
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
                    searchExecutionMode: SEARCH_EXECUTION_MODE.NONE,
                    hasExecutedSearch: false,
                };
            });
            return;
        }

        isFetchingRef.current = true;
        setState((old) => {
            return {
                ...old,
                hasExecutedSearch: true,
            };
        });

        try {
            const response = await call();
            
            if (response.isError) {
                setState((old) => {
                    return {
                        ...old,
                        list: page === 0? []: old.list,
                        searchApiErrorCode: getUserProfileSearchErrorCode(response.data.errorCode),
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
    const pagingInfo = useMemo<UserProfilePagingInfo>(() => {
        return {
            page,
            hasNext,
            handlers: {
                nextPage
            },
        };
    }, [page, hasNext, nextPage]);

    const searchInfo = useMemo<UserProfileSearchInfo>(
        () => {
            return {
                searchValue: state.searchValue,
                searchValueErrorCode: state.searchValueErrorCode, 
                searchType: state.searchType, 
                searchValueMinLen: state.searchValueMinLen,
                searchValueMaxLen: state.searchValueMaxLen, 
                handlers: {
                    executeSearch, 
                    changeSearchValue,
                    resetPage
                },
            };
        }, 
        [
            state.searchValue,
            state.searchValueErrorCode, 
            state.searchType, 
            state.searchValueMinLen,
            state.searchValueMaxLen, 
            executeSearch, 
            changeSearchValue,
            resetPage
        ]
    );

    const searchApiInfo = useMemo<UserProfileSearchApiInfo>(
        () => {
            return {
                isFetching: isFetch,
                list: state.list,
                isEmpty: state.list.length === 0,
                searchApiErrorCode: state.searchApiErrorCode,
                searchExecutionMode: state.searchExecutionMode,
                isSearchScheduled: state.searchExecutionMode !== SEARCH_EXECUTION_MODE.NONE,
                hasExecutedSearch: state.hasExecutedSearch,
            };
        }, 
        [
            isFetch,
            state.list,
            state.searchApiErrorCode,
            state.searchExecutionMode,
            state.hasExecutedSearch,
        ]
    );

    const value = useMemo<UseUserProfileListValue>(
        () => {
            return {
                pagingInfo,
                searchInfo,
                searchApiInfo
            };
        }, 
        [
            pagingInfo,
            searchInfo,
            searchApiInfo
        ]
    );
    return value;
};

export default useUserProfileList;