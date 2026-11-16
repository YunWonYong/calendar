package io.github.hswy.calendar.user.mapper;

import org.mapstruct.Mapper;

import io.github.hswy.calendar.user.model.UserProfileDTO;
import io.github.hswy.calendar.user.profile.UserProfileEntity;

@Mapper (componentModel = "spring")
public interface UserProfileMapper {
    
    UserProfileDTO toDTO(UserProfileEntity entity);
}
