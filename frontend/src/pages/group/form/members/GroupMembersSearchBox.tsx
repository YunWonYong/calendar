import type { FC } from "react";
import { memo, useCallback, useMemo } from "react";

import Button from "@/components/Button";
import Container from "@/components/Container";
import { TextInput } from "@/components/form/TextInput";
import Overlay from "@/components/overlay/Overlay";
import UserProfileImage from "@/components/user/profile/UserProfileImage";
import { BUTTON_COLOR, BUTTON_SIZE } from "@/domains/button/buttonType";
import { GROUP_MEMBER_MANIPULATION_TYPES, GROUP_MEMBER_STATUS, GROUP_MEMBER_TYPE } from "@/domains/group/member";
import { USER_PROFILE_SEARCH_ERROR_CODE, USER_PROFILE_SEARCH_ERROR_MESSAGE } from "@/domains/user/useUserProfileSearchError";
import useGroupMembersForm from "@/hooks/group/form/member/UseGroupMembersForm";
import useLocale from "@/hooks/locale/useLocale";
import useUserProfileList from "@/hooks/user/UseUserProfileList";
import { getInvalidErrorMessageByLocale } from "@/lib/validation/errorMessage";
import { isNullOrUndefined } from "@/lib/validation/validation";

import styles from "./GroupMembersSearchBox.module.css";

import type { LocaleType } from "@/domains/locale/locale";
import type { UserProfileType } from "@/domains/user/userType";
import type { UserProfilePagingInfo, UserProfileSearchApiInfo, UserProfileSearchInfo } from "@/domains/user/useUserProfileSearchType";

const GroupMembersSearchBox = () => {
    const { locale } = useLocale();
    const { searchInfo, searchApiInfo, pagingInfo } = useUserProfileList();
    const form = useGroupMembersForm();
    const addMember = useCallback((user: UserProfileType) => {
        form.addMember({
            ...user,
            status: GROUP_MEMBER_STATUS.INVITED,
            type: GROUP_MEMBER_TYPE.NORMAL,
        });
    }, [form.addMember]);

    const isSearchResultBoxShowFlag = useMemo(() => {
        if (searchInfo.searchValueErrorCode) {
            return false;
        }

        return searchApiInfo.hasExecutedSearch || searchApiInfo.isSearchScheduled;
    }, [searchInfo.searchValueErrorCode, searchApiInfo.hasExecutedSearch, searchApiInfo.isSearchScheduled]);

    const filteredList = useMemo<UserProfileType[]>(() => {
        if (searchApiInfo.list.length > 0) {
            const duplicate: Record<number, boolean> = {};
            form.formData.members.forEach((member) => {
                if (member.manipulationType === GROUP_MEMBER_MANIPULATION_TYPES.NEW) {
                    duplicate[member.userId] = true;
                }
            });

            return searchApiInfo.list.filter((el) => !duplicate[el.userId]);
        }

        return [];
    }, [form.formData, searchApiInfo.list]);
    return (
        <div
            className={ styles.searchBoxWrap }
        >
            <SearchInputBox
                locale={ locale }
                info={ searchInfo }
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

const SearchInputBox: FC<{ info: UserProfileSearchInfo; locale: LocaleType;}> = memo(({ locale, info }) => {
    const { searchValue, searchValueMaxLen, searchValueMinLen, searchValueErrorCode } = info;
    const { handlers } = info;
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
                    containerClassName={ styles.searchContainer }
                    className={ styles.searchInput }
                    value={ searchValue }
                    min={ searchValueMinLen }
                    minLength={ searchValueMinLen }
                    max={ searchValueMaxLen }
                    maxLength={ searchValueMaxLen }
                    autoComplete="off"
                />
                <Button
                    eventName="GROUP_MEMBERS_SEARCH"
                    size={ BUTTON_SIZE.MEDIUM }
                    onClick={ handlers.executeSearch }
                >
                    검색
                </Button>
            </div>
            <div
                className={ styles.searchInputErrorBox }
            >
                {
                    errorMessage
                        &&
                            <span
                                className={ styles.searchInputError }
                            >
                                {
                                    errorMessage
                                }
                            </span>
                }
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
                        <li>
                            <Loading />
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
    const { profileImage, profileImageType } = profile;
    return (
        <li
            className={ styles.profileWrap }
        >
            <div
                className={ styles.profile }
            >
                <UserProfileImage 
                    alt={ `${profile.userId}_${profile.nickname} profile image` }
                    profileImage={ profileImage }
                    profileImageType={ profileImageType }
                />
                <div
                    className={ styles.profileInfoBox }
                >
                    <div
                        className={ styles.nicknameBox }
                    >
                        <span
                            className={ styles.nickname }
                        >
                            {
                                profile.nickname
                            }
                            <span
                                className={ styles.tag }
                            >
                                #
                                { 
                                    profile.tag 
                                }
                            </span>
                        </span>
                    </div>
                </div>
            </div>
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
            <Loading />
        </Overlay>
    );
};

const Loading = () => {
    return (
        <div>
            <span>
                Loading....
            </span>
        </div>
    );
};

export default GroupMembersSearchBox;