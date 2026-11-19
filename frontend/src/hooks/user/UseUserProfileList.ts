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

const RESERVATION_SEARCH_DELAY = {
    IMMEDIATE: -1,
    DEBOUNCE: 2000,
    NONE: -2,
} as const;

type ReservationSearchDelayType = typeof RESERVATION_SEARCH_DELAY[keyof typeof RESERVATION_SEARCH_DELAY];

type UserProfileListStateType = {
    searchValue: string;
    page: number;
    hasNext: boolean;
    limit: number;
    // [TODO] errorCode, errorMessage 정의.
    errorCode?: InvalidErrorMessageType | string;
    searchType: "tag" | "nickname",
    list: UserProfileType[];
    empty: boolean;
    // [TODO] errorCode, errorMessage 정의.
    searchApiErrorCode?: string;
    reservationSearchDelay: ReservationSearchDelayType;
};

const TAG_REGEX = new RegExp(`^[A-Za-z0-9]{${TAG_MIN_LEN},${TAG_MAX_LEN}}$`);

const validationTag = (searchValue: string) => {
    const value = searchValue.slice(1);

    if (isNullOrUndefined(value) || isBlank(value)) {
        return INVALID_ERROR_MESSAGE_TYPES.EMPTY;
    }

    if (isOutsideLength(value, TAG_MIN_LEN, TAG_MAX_LEN)) {
        return INVALID_ERROR_MESSAGE_TYPES.OUTSIDE_LENGTH;
    }

    if (!TAG_REGEX.test(value)) {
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
    const [state, setState] = useState<UserProfileListStateType>({
        limit: 20,
        hasNext: false,
        page: 0,
        searchValue: "",
        searchType: "nickname",
        empty: true,
        list: [],
        reservationSearchDelay: RESERVATION_SEARCH_DELAY.NONE,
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
                reservationSearchDelay: isReservationSearch
                    ? RESERVATION_SEARCH_DELAY.DEBOUNCE
                    : RESERVATION_SEARCH_DELAY.NONE,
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
                    errorCode: "INVALID_LIMIT_VALUE"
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
                errorCode: undefined,
                reservationSearchDelay: RESERVATION_SEARCH_DELAY.IMMEDIATE,
            };
        });
    }, []);

    const nextPage = useCallback(() => {
        if (isFetchingRef.current) {
            return;
        }

        setState(old => {
            if (old.hasNext && isNullOrUndefined(old.searchApiErrorCode) && isNullOrUndefined(old.errorCode)) {
                return {
                    ...old,
                    page: old.page + 1,
                    reservationSearchDelay: RESERVATION_SEARCH_DELAY.IMMEDIATE,
                };
            }

            return old;
        });
    }, []);


    const serverApiParams = useMemo<UseServerApiParamType<UsersResponseBody>>(() => {
        return {
            api: async (otps) => {
                if (state.errorCode) {
                    return {
                        errorCode: state.errorCode
                            ? state.errorCode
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
    }, [state.searchValue, state.searchType, state.page, state.limit, state.errorCode]);

    const { call, isFetch } = useServerApi(serverApiParams);

    const search = useCallback(async () => {
        if (isFetchingRef.current || state.errorCode) {
            return;
        }
        
        const validationResult = validationSearcValue(state.searchValue);

        if (validationResult.errorCode) {
            setState((old) => {
                return {
                    ...old,
                    ...validationResult,
                    reservationSearchDelay: RESERVATION_SEARCH_DELAY.NONE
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
                        reservationSearchDelay: RESERVATION_SEARCH_DELAY.NONE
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
                    reservationSearchDelay: RESERVATION_SEARCH_DELAY.NONE
                }));
            }
        } finally {
            isFetchingRef.current = false;

            if (reservationSearchTicker.current) {
                clearTimeout(reservationSearchTicker.current);
                reservationSearchTicker.current = undefined;
            }
        }
    }, [call, state.searchValue, state.errorCode]);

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
                reservationSearchDelay: RESERVATION_SEARCH_DELAY.IMMEDIATE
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

        if (state.reservationSearchDelay !== RESERVATION_SEARCH_DELAY.NONE) {
            if (state.reservationSearchDelay === RESERVATION_SEARCH_DELAY.IMMEDIATE) {
                search();
                return;
            }

            reservationSearchTicker.current = setTimeout(() => {
                reservationSearchTicker.current = undefined;
                setState((old) => ({ ...old, reservationSearchDelay: RESERVATION_SEARCH_DELAY.NONE, }));
                search();
            }, state.reservationSearchDelay);
        }
    }, [search, isFetch, state.reservationSearchDelay]);

    consoleLogger.debug("UseUserProfileList\n\t", state);
    return {
        page: state.page,
        searchValue: state.searchValue,
        hasNext: state.hasNext,
        errorCode: state.errorCode,
        searchType: state.searchType,
        list: state.list,
        empty: state.empty,
        searchApiErrorCode: state.searchApiErrorCode,
        isReservationSearch: state.reservationSearchDelay !== RESERVATION_SEARCH_DELAY.NONE,
        isFetch,
        handlers: {
            search,
            resetPage,
            nextPage,
            changeLimit,
            changeSearchValue,
        },
    };
};

export default useUserProfileList;