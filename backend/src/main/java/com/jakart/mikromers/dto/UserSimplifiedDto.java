package com.jakart.mikromers.dto;

import java.util.List;

public record UserSimplifiedDto(
    Long id, String name, String surname, String username, List<UserItemsSimplifiedDto> items)
{}

