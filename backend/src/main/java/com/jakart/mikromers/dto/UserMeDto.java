package com.jakart.mikromers.dto;

public record UserMeDto(
        Long id,
        String username,
        String avatarUrl
) {
}
