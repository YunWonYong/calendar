import type { FC } from "react";
import { memo, useMemo } from "react";

import Button from "@/components/Button";
import { TextInput } from "@/components/form/TextInput";
import { BUTTON_SIZE } from "@/domains/button/buttonType";
import useUserProfileList from "@/hooks/user/UseUserProfileList";

import styles from "./GroupMembersSearchBox.module.css";

import type { LocaleType } from "@/domains/locale/locale";
import type { UserProfileSearchInfo } from "@/domains/user/useUserProfileSearchType";
import useLocale from "@/hooks/locale/useLocale";
import { getInvalidErrorMessageByLocale } from "@/lib/validation/errorMessage";

const GroupMembersSearchBox = () => {
    const { locale } = useLocale();
    const { searchInfo, searchApiInfo } = useUserProfileList();
    return (
        <div
            className={ styles.searchBoxWrap }
        >
            <SearchInputBox
                locale={ locale }
                info={ searchInfo }
            />
            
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


// const LoadingComponent = () => {
//     return (
//         <Overlay>
//             <div>
//                 Loading....
//             </div>
//         </Overlay>
//     );
// };

export default GroupMembersSearchBox;