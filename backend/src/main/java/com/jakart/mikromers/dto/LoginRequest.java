package com.jakart.mikromers.dto;

public record LoginRequest(
        String username,
        String password
) {
}
