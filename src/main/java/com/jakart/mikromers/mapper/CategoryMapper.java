package com.jakart.mikromers.mapper;

import com.jakart.mikromers.dto.CategoryDto;
import com.jakart.mikromers.model.Category;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class CategoryMapper {
  public CategoryDto map(Category category) {
    if (category == null) {
      return null;
    }
    Long parentId = category.getId() != null ? category.getParent().getId() : null;
    List<CategoryDto> children = category.getChildren().stream().map(this::map).toList();
    return new CategoryDto(category.getId(), category.getName(), parentId, children);
  }
}
