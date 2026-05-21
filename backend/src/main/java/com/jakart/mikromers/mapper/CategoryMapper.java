package com.jakart.mikromers.mapper;

import com.jakart.mikromers.dto.CategoryDto;
import com.jakart.mikromers.dto.CategoryMenuBreadcrumbDto;
import com.jakart.mikromers.model.Category;

public class CategoryMapper {
  public static CategoryDto toDto(Category category) {
    return new CategoryDto(
        category.getId(),
        category.getName(),
        category.getParent() != null ? category.getParent().getId() : null,
        category.getChildren().stream().map(Category::getId).toList());
  }
  public static CategoryMenuBreadcrumbDto mapToMenuDto(
            Category category
    ) {
        return new CategoryMenuBreadcrumbDto(
                category.getId(),
                category.getName(),
                category.getChildren()
                        .stream()
                        .map(CategoryMapper::mapToMenuDto)
                        .toList()
        );
    }
}
