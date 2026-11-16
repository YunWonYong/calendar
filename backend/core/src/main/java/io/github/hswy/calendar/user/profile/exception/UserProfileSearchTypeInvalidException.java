package io.github.hswy.calendar.user.profile.exception;

import io.github.hswy.calendar.global.exception.ApplicationException;

public class UserProfileSearchTypeInvalidException extends ApplicationException {
    
    public UserProfileSearchTypeInvalidException(String searchTypeParamValue) {
        super(
            "INVALID_USER_PROFILE_SEARCH_TYPE",
            String.format(
                "invalid search type query parameter. key[searchType = %s]",
                searchTypeParamValue
            )
        );
    }
}
