package io.github.hswy.calendar.user.service;

import org.springframework.data.domain.Slice;
import org.springframework.stereotype.Service;

import io.github.hswy.calendar.user.mapper.UserProfileMapper;
import io.github.hswy.calendar.user.model.UserListPagingRequestParams;
import io.github.hswy.calendar.user.model.UserListResponseBody;
import io.github.hswy.calendar.user.profile.UserProfileEntity;
import io.github.hswy.calendar.user.profile.UserProfileProcessor;
import io.github.hswy.calendar.user.profile.model.UserProfileSearchType;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserProfileService {
    private final UserProfileProcessor processor;
    private final UserProfileMapper userProfileMapper;

    public UserListResponseBody list(UserProfileSearchType searchType, UserListPagingRequestParams pagingParams) {
        Slice<UserProfileEntity> slice = processor.list(
            searchType,
            pagingParams.getSearchValue(),
            pagingParams.getPageOrDefault(),
            pagingParams.getLimitOrDefault()
        );

        return UserListResponseBody
            .builder()
                .empty(slice.isEmpty())
                .hasNext(slice.hasNext())
                .list(slice.map(userProfileMapper::toDTO).toList())
            .build();
    }
}
