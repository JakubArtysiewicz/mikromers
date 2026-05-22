package com.jakart.mikromers.dto;

import java.util.List;

public record UserDetailedDto (
    Long id, String username, String bio ,String avatarUrl ,List<UserItemsSimplifiedDto> items
){ }
