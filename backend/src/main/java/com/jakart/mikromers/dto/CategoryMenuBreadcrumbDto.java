package com.jakart.mikromers.dto;

import java.util.List;

public record CategoryMenuBreadcrumbDto(
        Long id,
        String name,
        List<CategoryMenuBreadcrumbDto> categoryBreadcrumbChild
) {
}
