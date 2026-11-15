package io.github.hswy.calendar.group.model;

import io.github.hswy.calendar.group.GroupEmblemType;
import io.github.hswy.calendar.group.GroupVisibilityType;

public record GroupCreationDTO(
    Long leaderUserId,
    String fullName,
    String shortName,
    Integer subLearderLimitCount,
    Integer memberLimitCount,
    GroupVisibilityType visibilityType,
    GroupEmblemType emblemType,
    String emblemId
){};
