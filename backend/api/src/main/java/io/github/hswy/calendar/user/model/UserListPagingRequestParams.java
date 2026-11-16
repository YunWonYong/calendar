package io.github.hswy.calendar.user.model;

import io.github.hswy.calendar.global.model.PagingRequestParams;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.Setter;

@Getter 
@Setter 
public class UserListPagingRequestParams extends PagingRequestParams {

    @NotBlank 
    @Pattern(regexp = "^[a-zA-Z\\p{IsHangul}\\p{IsHiragana}\\p{IsKatakana}\\p{IsHan}][a-zA-Z\\p{IsHangul}\\p{IsHiragana}\\p{IsKatakana}\\p{IsHan}_0-9]{1,}$")
    private String searchValue;
}
