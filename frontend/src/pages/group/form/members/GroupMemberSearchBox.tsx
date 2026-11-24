import type { FC } from "react";
import { memo } from "react";

import Button from "@/components/Button";
import { TextInput } from "@/components/form/TextInput";
import { BUTTON_SIZE } from "@/domains/button/buttonType";
import useUserProfileList from "@/hooks/user/UseUserProfileList";

import styles from "./GroupMemberSearchBox.module.css";

import type { UserProfileSearchInfo } from "@/domains/user/useUserProfileSearchType";

const GroupMembersSearchBox = () => {
    const { searchInfo, searchApiInfo } = useUserProfileList();
    // const [showSearchResultContainer, setShowSearchResultContainer] = useState(false);
    return (
        <div
            className={ styles.searchBoxWrap }
        >
            <SearchBox
                info={ searchInfo }
                isEmpty={ searchApiInfo.isEmpty }
            />

            {/* {
                showSearchResultContainer &&
                    <div
                        className={ styles.searchResultContainer }
                    >
                            {
                                page === 0 && (isFetch || isSearchScheduled || isEmpty || searchApiErrorCode)
                                    ?   isFetch || isSearchScheduled 
                                            ?   <LoadingComponent />
                                            :   <SearchFailedResult 
                                                    searchApiErrorCode={ searchApiErrorCode }
                                                />
                                    :   <UserProfileList 
                                            userProfileList={ list }
                                            isEmpty={ isEmpty }
                                            searchApiErrorCode={ searchApiErrorCode }
                                            isFetch={ isFetch }
                                            hasNext={ hasNext }
                                            nextPage={ handlers.nextPage }
                                        />
                            }
                    </div>
            } */}
        </div>
    );
};

const SearchBox: FC<{ info: UserProfileSearchInfo; isEmpty: boolean;  }> = memo(({ info, isEmpty }) => {
    const { searchValue, searchValueMaxLen, searchValueMinLen, searchValueErrorCode } = info;
    const { handlers } = info;
    return (
        <div
            className={ styles.searchBox }
        >
            <div>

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

                />
                <Button
                    eventName="GROUP_MEMBERS_SEARCH"
                    size={ BUTTON_SIZE.MEDIUM }
                    onClick={() => {
                        if (searchValueErrorCode) {
                            return;
                        }

                        if (!isEmpty) {
                            handlers.resetPage();
                            return;
                        }
                        
                        handlers.executeSearch();
                    }}
                >
                    검색
                </Button>
            </div>
            <div>
                {
                    searchValueErrorCode
                }
            </div>
        </div>
    );
});

// const SearchFailedResult: FC<SearchFailedResultProps> = ({ searchApiErrorCode }) => {
//     return (
//         <div
//             className={ styles.searchFailedResultContainer }
//         >
//             {
//                 searchApiErrorCode
//                     ?   <div
//                             className={ styles.searchFailedErrorMessageBox }
//                         >
//                             <h3>
//                                 검색을 실패했습니다.
//                             </h3>
//                             <p>
//                                 {
//                                     searchApiErrorCode
//                                 }
//                             </p>
//                         </div>
//                     :   <div>
//                             검색 결과가 없습니다.
//                         </div>
//             }
//         </div>
//     );
// };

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