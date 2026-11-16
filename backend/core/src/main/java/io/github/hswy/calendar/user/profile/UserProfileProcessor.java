package io.github.hswy.calendar.user.profile;

import java.util.Optional;

import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Component;

import io.github.hswy.calendar.global.annotations.RequireTransaction;
import io.github.hswy.calendar.global.exception.ApplicationException;
import io.github.hswy.calendar.global.tag.TagGenerator;
import io.github.hswy.calendar.social.account.oauth2.SocialOAuth2UserInfo;
import io.github.hswy.calendar.user.profile.exception.UserProfileNotFoundException;
import io.github.hswy.calendar.user.profile.model.UserProfileSearchType;
import lombok.RequiredArgsConstructor;

@Component 
@RequiredArgsConstructor 
public class UserProfileProcessor {
    
    private final UserProfileRepository repo;
    private final TagGenerator tagGenerator;

    @RequireTransaction 
    public UserProfileEntity createNewUserProfile(Long userId, SocialOAuth2UserInfo info) throws ApplicationException {
        String nickname = info.getNickname();
        String profileImage = info.getProfileImage();
        UserProfileImageType profileType = UserProfileImageType.URL;
        if (profileImage == null || profileImage.isBlank()) {
            profileType = UserProfileImageType.ID;
            profileImage = "DEFAULT_USER_PROFILE_IMAGE";
        }

        UserProfileEntity newEntity = UserProfileEntity
            .builder()
                .userId(userId)
                .nickname(nickname)
                .tel(info.getTel())
                .email(info.getEmail())
                .profileImageType(profileType)
                .profileImage(profileImage)
            .build();

        while(true) {
            // [TODO] lock
            String tag = tagGenerator.generate();
            if (!repo.existsByNicknameAndTag(nickname, tag)) {
                newEntity.setTag(tag);
                return repo.save(newEntity);
            }
        }
    }

    @Cacheable(
        cacheNames = "USER:PROFILE",
        key = "#userId"
    )
    public UserProfileEntity getUserProfile(Long userId) {
        Optional<UserProfileEntity> entityOpt = repo.findById(userId);
        if (entityOpt.isEmpty()) {
            throw new UserProfileNotFoundException(userId);
        }

        return entityOpt.get();
    }

    @RequireTransaction 
    public UserProfileEntity changeEmail(Long userId, String email) {
        UserProfileEntity profileEntity = getUserProfile(userId);
        profileEntity.changeEmail(email);
        // [TODO] user history oldEmail
        // String oldEmail = profileEntity.changeEmail(email);
        return profileEntity;
    }

    @RequireTransaction 
    public UserProfileEntity changeTel(Long userId, String tel) {
        UserProfileEntity profileEntity = getUserProfile(userId);
        profileEntity.changeTel(tel);
        // [TODO] user history oldTel
        // String oldTel = profileEntity.changeTel(tel);
        return profileEntity;
    }

    public Slice<UserProfileEntity> list(UserProfileSearchType searchType, String searchValue, int page, int limit) {
        boolean isTagSearchType = searchType.equals(UserProfileSearchType.TAG);

        Sort sort = Sort.by(
            Sort.Order.asc(isTagSearchType? "tag": "nickname"),
            Sort.Order.asc("userId")
        );
        
        Pageable pageable = PageRequest.of(
            page,
            limit,
            sort
        );

        if (isTagSearchType) {
            return repo.findByTagContainingIgnoreCase(
                searchValue,
                pageable
            );
        }

        return repo.findByNicknameContainingIgnoreCase(
            searchValue,
            pageable
        );
    }
}
 