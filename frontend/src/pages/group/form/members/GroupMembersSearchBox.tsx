import type { FC } from "react";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

import { consoleLogger } from "@/analytics/logger/console";
import Button from "@/components/Button";
import Container from "@/components/Container";
import { TextInput } from "@/components/form/TextInput";
import Loading from "@/components/loading/Loading";
import Overlay from "@/components/overlay/Overlay";
import { BUTTON_COLOR, BUTTON_SIZE } from "@/domains/button/buttonType";
import { GROUP_MEMBER_MANIPULATION_TYPES, GROUP_MEMBER_PROFILE_META_TYPE, GROUP_MEMBER_STATUS, GROUP_MEMBER_TYPE } from "@/domains/group/member";
import { USER_PROFILE_SEARCH_ERROR_CODE, USER_PROFILE_SEARCH_ERROR_MESSAGE } from "@/domains/user/useUserProfileSearchError";
import useGroupMembersAction from "@/hooks/group/form/member/UseGroupMembersAction";
import useGroupMembersForm from "@/hooks/group/form/member/UseGroupMembersForm";
import useLocale from "@/hooks/locale/useLocale";
import useUserProfileList from "@/hooks/user/UseUserProfileList";
import { getInvalidErrorMessageByLocale } from "@/lib/validation/errorMessage";
import { isNullOrUndefined } from "@/lib/validation/validation";

import GroupMemberProfile from "./GroupMemberProfile";

import styles from "./GroupMembersSearchBox.module.css";

import type { GroupMemberMetadataProps } from "@/domains/group/member";
import type { LocaleType } from "@/domains/locale/locale";
import type { UserProfileType } from "@/domains/user/userType";
import type { UserProfilePagingInfo, UserProfileSearchApiInfo, UserProfileSearchInfo } from "@/domains/user/useUserProfileSearchType";

const GroupMembersSearchBox = () => {
    const { locale } = useLocale();
    const { searchInfo, searchApiInfo, pagingInfo } = useUserProfileList();
    const { formData } = useGroupMembersForm();
    const formActions = useGroupMembersAction();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [ isResultDismissed, setIsResultDismissed ] = useState<boolean>(false);
    const addMember = useCallback((user: UserProfileType) => {
        formActions.addMember({
            ...user,
            status: GROUP_MEMBER_STATUS.INVITED,
            type: GROUP_MEMBER_TYPE.NORMAL,
        });
    }, [formActions.addMember]);

    useEffect(() => {
        if (isNullOrUndefined(wrapperRef.current)) {
            return;
        }

        const hanldePointerDown = (event: PointerEvent) => {
            if (isNullOrUndefined(wrapperRef.current)) {
                return;
            }

            if (!wrapperRef.current.contains(event.target as Node)) {
                setIsResultDismissed (true);
            }
        };

        window.addEventListener("pointerdown", hanldePointerDown);

        return () => {
            window.removeEventListener("pointerdown", hanldePointerDown);
        };
    }, []);

    const isSearchResultBoxShowFlag = useMemo(() => {
        if (isResultDismissed || searchInfo.searchValueErrorCode) {
            return false;
        }

        return searchApiInfo.hasExecutedSearch || searchApiInfo.isSearchScheduled;
    }, [isResultDismissed, searchInfo.searchValueErrorCode, searchApiInfo.hasExecutedSearch, searchApiInfo.isSearchScheduled]);

    const filteredList = useMemo<UserProfileType[]>(() => {
        if (searchApiInfo.list.length > 0) {
            const duplicate: Record<number, boolean> = {};
            formData.members.forEach((member) => {
                if (member.manipulationType === GROUP_MEMBER_MANIPULATION_TYPES.NEW) {
                    duplicate[member.userId] = true;
                }
            });

            return searchApiInfo.list.filter((el) => !duplicate[el.userId]);
        }

        return [];
    }, [formData, searchApiInfo.list]);

    const searchInputBoxHandlers = useMemo(() => {
        const set = () => setIsResultDismissed(false);
        return {
            changeSearchValue: (value: string) => {
                set();
                searchInfo.handlers.changeSearchValue(value);
            },
            executeSearch: () => {
                set();
                searchInfo.handlers.executeSearch();
            },
            onFocus: () => set(),
        };
    }, [searchInfo.handlers.changeSearchValue, searchInfo.handlers.executeSearch]);
    return (
        <div
            className={ styles.searchBoxWrap }
            ref={ wrapperRef }
        >
            <SearchInputBox
                locale={ locale }
                info={ searchInfo }
                handlers={ searchInputBoxHandlers }
            />
            {
                isSearchResultBoxShowFlag &&
                    <SearchResultBox 
                        addMember={ addMember }
                        apiInfo={ searchApiInfo }
                        pagingInfo={ pagingInfo }
                        locale={ locale }
                        list={ filteredList }
                    />
            }
        </div>
    );
};

type SearchInputBoxProps = { 
    info: UserProfileSearchInfo; 
    locale: LocaleType; 
    handlers: {
        changeSearchValue: (value: string) => void; 
        executeSearch: () => void; 
        onFocus: () => void;
    };
};

const SearchInputBox: FC<SearchInputBoxProps> = memo(({ locale, info, handlers }) => {
    const { searchValue, searchValueMaxLen, searchValueMinLen, searchValueErrorCode } = info;
    const errorMessage = useMemo(() => {
        if (searchValueErrorCode) {
            return getInvalidErrorMessageByLocale(
                searchValueErrorCode,
                locale,
                {
                    maxLength: searchValueMaxLen, 
                    minLength: searchValueMinLen,
                }
            );
        }
    }, [locale, searchValueErrorCode, searchValueMaxLen, searchValueMinLen]);
    return (
        <div
            className={ styles.searchInputBoxWrap }
        >
            <div
                className={ styles.searchInputBox }
            >
                <TextInput
                    type="text" 
                    id="searchText"
                    name="searchText"
                    onChange={(event) => {
                        handlers.changeSearchValue(event.target.value);
                    }}
                    onFocus={ handlers.onFocus }
                    containerClassName={ styles.searchContainer }
                    value={ searchValue }
                    min={ searchValueMinLen }
                    minLength={ searchValueMinLen }
                    max={ searchValueMaxLen }
                    maxLength={ searchValueMaxLen }
                    autoComplete="off"
                    isError={ errorMessage !== undefined }
                    helperText={ errorMessage }
                />
                <Button
                    eventName="GROUP_MEMBERS_SEARCH"
                    size={ BUTTON_SIZE.MEDIUM }
                    onClick={ handlers.executeSearch }
                >
                    검색
                </Button>
            </div>
        </div>
    );
});

type SearchFailedData = 
    {
        isFailed: true;
        isError: true;
        isEmpty: false;
        message: string;
    } |
    {
        isFailed: true;
        isError: false;
        isEmpty: true;
        message: string;
    } |
    {
        isFailed: false;
        isError?: boolean;
        isEmpty?: boolean;
        message?: string;
    };

type SearchResultBoxProps = {
    addMember: (user: UserProfileType) => void; 
    apiInfo: UserProfileSearchApiInfo; 
    pagingInfo: UserProfilePagingInfo; 
    locale: LocaleType;
    list: UserProfileType[];
};

const SearchResultBox: FC<SearchResultBoxProps> = memo((props) => {
    const { apiInfo, pagingInfo, locale, addMember, list } = props;
    const { isEmpty, isFetching, searchApiErrorCode } = apiInfo;
    const { page, hasNext, handlers: { nextPage } } = pagingInfo;
    const isFirstPage = useMemo(() => page === 0, [page]);

    const failedData = useMemo<SearchFailedData>(() => {
        const messages = USER_PROFILE_SEARCH_ERROR_MESSAGE[locale];

        if (!isNullOrUndefined(searchApiErrorCode)) {
            return {
                isFailed: true,
                isError: true,
                message: messages[searchApiErrorCode],
                isEmpty: false,
            };
        } else if (isEmpty || list.length === 0) {
            return {
                isFailed: true,
                isEmpty: true,
                message: messages[USER_PROFILE_SEARCH_ERROR_CODE.EMPTY],
                isError: false,
            };
        }

        return {
            isFailed: false,
        };
    }, [locale, isEmpty, searchApiErrorCode, list]);
    return (
        <div
            className={ styles.searchResultBoxWrap }
        >
            {
                isFirstPage && isFetching
                    ?   <FirstPageLoading />
                    :   isFirstPage && failedData.isFailed
                            ?   <FirstSearchFailedResultBox
                                    data={ failedData }
                                />
                            :   <UserProfileList
                                    list={ list }
                                    isFetching={ isFetching }
                                    nextPage={ nextPage }
                                    hasNext={ hasNext }
                                    addMember={ addMember }
                                />
            }
        </div>
    );
});

const FirstSearchFailedResultBox: FC<{ data: SearchFailedData; }> = memo(({ data }) => {
    if (!data.isFailed) {
        return;
    }

    return (
        <div
            className={ styles.searchFailedBoxWrap }
        >
            {
                data.message.split("\n").map((m) => {
                    return (
                        <span
                            key={ m }
                            data-is-error={ data.isError }
                        >
                            {
                                m
                            }
                        </span>
                    );
                })
            }
        </div>
    );
});

type UserProfileListProps = {
    list: UserProfileType[];
    isFetching: boolean;
    hasNext: boolean;
    nextPage: () => void;
    addMember: (user: UserProfileType) => void;
};

const UserProfileList: FC<UserProfileListProps> = memo(({ list, isFetching, hasNext, addMember, nextPage }) => {
    const onReachEnd = useCallback(() => {
        if (!hasNext || isFetching) {
            return;
        }

        nextPage();
    }, [hasNext, isFetching, nextPage]);
    return (
        <Container
            onReachEnd={ onReachEnd }
        >
            <ul
                className={ styles.profileList }
            >
                {
                    list.map((profile) => {
                        return (
                            <UserProfile
                                key={ profile.userId }
                                profile={ profile }
                                addMember={ addMember }
                            />
                        );
                    })
                }
                {
                    isFetching &&
                        <li
                            className={ styles.nextPageLoadingWrap }
                        >
                            <Loading 
                                hiddenSpinner={ true }
                                textClassName={ styles.loadingText }
                            />
                        </li>
                }
            </ul>
        </Container>
    );
});

type UserProfileProps = {
    profile: UserProfileType;
    addMember: (user: UserProfileType) => void;
};

const UserProfile: FC<UserProfileProps> = memo(({ profile, addMember }) => {
    const metadata = useMemo<GroupMemberMetadataProps>(()=> {
        const isFriend = Math.floor(Math.random() * 2) % 2 === 0;
        return {
            // [GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS]: profile.isFriend === true,
            [GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS]: {
                data: isFriend,
                disabled: false,
                readonly: false,
                type: GROUP_MEMBER_PROFILE_META_TYPE.FRIENDS,
            },
        };
    }, [profile.isFriend]);
    consoleLogger.debug(`${profile.nickname + "#" + profile.tag} = ${JSON.stringify(metadata)}`);
    return (
        <li
            className={ styles.profileWrap }
        >
            <GroupMemberProfile 
                profile={ profile }
                metadata={ metadata }
            />
            <div>
                <Button
                    eventName="GROUP_CREATE_MEMBER_ADD"
                    onClick={() => addMember(profile)}
                    color={ BUTTON_COLOR.TEAL }
                    title="추가"
                />
            </div>
        </li>
    );
});


const FirstPageLoading = () => {
    return (
        <Overlay>
            <Loading
                spinnerClassName={ styles.loadingSpinner }
                textClassName={ styles.loadingText }                
            />
        </Overlay>
    );
};

export default GroupMembersSearchBox;