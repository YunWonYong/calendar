package io.github.hswy.calendar.user.profile.model;

import io.github.hswy.calendar.user.profile.exception.UserProfileSearchTypeInvalidException;

public enum UserProfileSearchType {
    NICKNAME("nickname"),
    TAG("tag");

    private final String type;

    UserProfileSearchType(String type) {
        this.type = type;
    }

    public static UserProfileSearchType getOrDefault(String searchType) {
        if (searchType == null || searchType.isBlank()) {
            return UserProfileSearchType.NICKNAME;
        }

        for (UserProfileSearchType value : values()) {
            if (value.type.equalsIgnoreCase(searchType)) {
                return value;
            }
        }

        throw new UserProfileSearchTypeInvalidException(searchType);
    }
}
