package io.github.hswy.calendar.user.model;

import io.github.hswy.calendar.user.profile.UserProfileImageType;

public record UserProfileDTO(
    Long userId,
    String tag,
    String nickname,
    UserProfileImageType profileImageType,
    String profileImage
){}
