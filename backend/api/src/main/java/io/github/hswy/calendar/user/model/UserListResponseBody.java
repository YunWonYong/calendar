package io.github.hswy.calendar.user.model;

import java.util.List;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@NoArgsConstructor 
@AllArgsConstructor(access = AccessLevel.PRIVATE)
@Getter 
@Builder 
public class UserListResponseBody {
    private boolean empty;
    private boolean hasNext;
    private List<UserProfileDTO> list;
}
