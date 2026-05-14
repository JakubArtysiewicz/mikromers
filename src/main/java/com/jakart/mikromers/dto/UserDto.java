package com.jakart.mikromers.dto;

import java.util.List;

public record UserDto(
    Long id, String name, String surname, String nickname, List<UserItemsDto> items) {}
