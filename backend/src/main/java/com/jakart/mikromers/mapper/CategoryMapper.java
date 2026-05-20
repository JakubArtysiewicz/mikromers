package com.jakart.mikromers.mapper;

import com.jakart.mikromers.dto.CategoryDto;
import com.jakart.mikromers.model.Category;
import java.util.List;
import org.springframework.stereotype.Component;

public class CategoryMapper {
    public static CategoryDto toDto(Category category) {

        return new CategoryDto(
                category.getId(),
                category.getName(),
                category.getParent() != null
                        ? category.getParent().getId()
                        : null,
                category.getChildren()
                        .stream()
                        .map(Category::getId)
                        .toList()
        );
    }
}