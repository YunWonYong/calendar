package io.github.hswy.calendar.user.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import io.github.hswy.calendar.common.model.ApiResponseBody;
import io.github.hswy.calendar.user.model.UserListPagingRequestParams;
import io.github.hswy.calendar.user.model.UserListResponseBody;
import io.github.hswy.calendar.user.profile.model.UserProfileSearchType;
import io.github.hswy.calendar.user.service.UserProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;


@RestController 
@RequestMapping("/users")
@RequiredArgsConstructor 
public class UsersController {
    private final UserProfileService userProfileService;
    
    @GetMapping 
    public ApiResponseBody<UserListResponseBody> list(
        @RequestParam(name = "searchType", required = false) String searchTypeParam,
        @Valid @ModelAttribute UserListPagingRequestParams pagingParams
    ) {
        UserProfileSearchType searchType = UserProfileSearchType.getOrDefault(searchTypeParam);
        return ApiResponseBody.success(userProfileService.list(searchType, pagingParams));
    }
}
