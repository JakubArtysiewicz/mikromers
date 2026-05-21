package com.jakart.mikromers.mapper;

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
  public static UserSimplifiedDto toSimplidfiedDto(User user) {
    return new UserSimplifiedDto(
        user.getId(),
        user.getAccount().getName(),
        user.getAccount().getSurname(),
        user.getAccount().getUsername(),
        user.getItems().stream().map(UserItemMapper::toSimplifiedDto).toList());
  }
}
