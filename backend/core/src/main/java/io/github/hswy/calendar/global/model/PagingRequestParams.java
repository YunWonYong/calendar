package io.github.hswy.calendar.global.model;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Getter;
import lombok.Setter;

@Getter 
@Setter 
public class PagingRequestParams {

    @Min(0)
    private Integer page;

    @Min(1)
    @Max(100)
    private Integer limit;

    public int getPageOrDefault() {
        return page == null
            ? 0
            : page;
    }

    public int getLimitOrDefault() {
        return limit == null
            ? 20
            : limit;
    }
}
