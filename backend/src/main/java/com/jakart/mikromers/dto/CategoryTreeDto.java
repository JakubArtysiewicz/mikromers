package com.jakart.mikromers.dto;

import java.util.List;

public record CategoryTreeDto(
        Long id,
        String name,
        List<CategoryTreeDto> children

) {}