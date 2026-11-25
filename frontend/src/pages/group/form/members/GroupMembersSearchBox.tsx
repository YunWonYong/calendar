import type { FC } from "react";
import { memo, useMemo } from "react";

import Button from "@/components/Button";
import { TextInput } from "@/components/form/TextInput";
import Overlay from "@/components/overlay/Overlay";
import { BUTTON_SIZE } from "@/domains/button/buttonType";
import { USER_PROFILE_SEARCH_ERROR_CODE, USER_PROFILE_SEARCH_ERROR_MESSAGE } from "@/domains/user/useUserProfileSearchError";
import useLocale from "@/hooks/locale/useLocale";
import useUserProfileList from "@/hooks/user/UseUserProfileList";
import { getInvalidErrorMessageByLocale } from "@/lib/validation/errorMessage";
import { isNullOrUndefined } from "@/lib/validation/validation";

import styles from "./GroupMembersSearchBox.module.css";

import type { LocaleType } from "@/domains/locale/locale";
import type { UserProfilePagingInfo, UserProfileSearchApiInfo, UserProfileSearchInfo } from "@/domains/user/useUserProfileSearchType";

const GroupMembersSearchBox = () => {
    const { locale } = useLocale();
    const { searchInfo, searchApiInfo, pagingInfo } = useUserProfileList();
    const isSearchResultBoxShowFlag = useMemo(() => {
        if (searchInfo.searchValueErrorCode) {
            return false;
        }

        return searchApiInfo.hasExecutedSearch || searchApiInfo.isSearchScheduled;
    }, [searchInfo.searchValueErrorCode, searchApiInfo.hasExecutedSearch, searchApiInfo.isSearchScheduled]);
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
                        apiInfo={ searchApiInfo }
                        pagingInfo={ pagingInfo }
                        locale={ locale }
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

const SearchResultBox: FC<{ apiInfo: UserProfileSearchApiInfo; pagingInfo: UserProfilePagingInfo; locale: LocaleType; }> = memo((props) => {
    const { apiInfo, pagingInfo, locale } = props;
    const { isEmpty, isFetching, searchApiErrorCode } = apiInfo;
    const { page } = pagingInfo;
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
        } else if (isEmpty) {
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
    }, [locale, isEmpty, searchApiErrorCode]);
    return (
        <div
            className={ styles.searchResultBoxWrap }
        >
            {
                isFirstPage && isFetching
                    ?   <LoadingComponent />
                    :   isFirstPage && failedData.isFailed
                            ?   <FirstSearchFailedResultBox
                                    data={ failedData }
                                />
                            :   <></>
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

// type UserProfileListProps = {
//     userProfileList: UserProfileType[];
//     isFetch: boolean;
//     hasNext: boolean;
//     isEmpty: boolean;
//     searchApiErrorCode: string | undefined;
//     nextPage: () => void;
// };

// const UserProfileList: FC<UserProfileListProps> = ({ userProfileList, isFetch }) => {
//     return (
//         <Container>
//             <ul>
//                 {
//                     userProfileList.map((userProfile) => {
//                         return (
//                             <UserProfile
//                                 key={ userProfile.userId }
//                                 profile={ userProfile }
//                             />
//                         );
//                     })
//                 }
//                 {
//                     isFetch &&
//                         <li>
//                             loading...
//                         </li>
//                 }
//             </ul>
//         </Container>
//     );
// };

// type UserProfileProps = {
//     profile: UserProfileType;
// };

// const UserProfile: FC<UserProfileProps> = memo(({ profile }) => {
//     return (
//         <li>
//             {
//                 profile.nickname
//             }
//         </li>
//     );
// });


const LoadingComponent = () => {
    return (
        <Overlay>
            <div>
                Loading....
            </div>
        </Overlay>
    );
};

export default GroupMembersSearchBox;