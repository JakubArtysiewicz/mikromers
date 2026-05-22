package com.jakart.mikromers.mapper;

import com.jakart.mikromers.dto.UserDetailedDto;
import com.jakart.mikromers.dto.UserDto;
import com.jakart.mikromers.dto.UserSimplifiedDto;
import com.jakart.mikromers.model.User;

public class UserMapper {
    public static UserDto toDto(User user) {
        return new UserDto(
                user.getId(),
                user.getAccount().getName(),
                user.getAccount().getSurname(),
                user.getAccount().getUsername(),
                user.getItems().stream().map(UserItemMapper::toDto).toList());
    }
  public static UserSimplifiedDto toSimplifiedDto(User user) {
    return new UserSimplifiedDto(
        user.getId(),
        user.getAccount().getName(),
        user.getAccount().getSurname(),
        user.getAccount().getUsername(),
        user.getItems().stream().map(UserItemMapper::toSimplifiedDto).toList());
  }
  public static UserDetailedDto toDetailedDto(User user){
        return new UserDetailedDto(
                user.getId(),
                user.getBio(),
                user.getAccount().getUsername(),
                user.getAvatarUrl(),
                user.getItems().stream().map(UserItemMapper::toSimplifiedDto).toList()
        );
  }
}
