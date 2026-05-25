package com.jakart.mikromers.service;

import com.jakart.mikromers.dto.CategoryBreadcrumbDto;
import com.jakart.mikromers.dto.CategoryMenuBreadcrumbDto;
import com.jakart.mikromers.mapper.CategoryMapper;
import com.jakart.mikromers.model.Category;
import com.jakart.mikromers.repository.CategoryRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryService {
    private final CategoryRepository categoryRepository;

    public List<CategoryBreadcrumbDto> getBreadcrumbs(
            Long categoryId
    ) {

        Category category = categoryRepository
                .findById(categoryId)
                .orElseThrow();
        List<CategoryBreadcrumbDto> breadcrumbs =
                new ArrayList<>();

        while (category != null) {
            breadcrumbs.add(
                    new CategoryBreadcrumbDto(
                            category.getId(),
                            category.getName()
                    )
            );
            category = category.getParent();
        }
        Collections.reverse(breadcrumbs);
        return breadcrumbs;
    }

    public List<CategoryMenuBreadcrumbDto> getBreadcrumbsToMenu(
    ){
        List<Category> rootCategories = categoryRepository.findByParentIsNull();

        return rootCategories.stream()
                .map(CategoryMapper::mapToMenuDto)
                .toList();
    }

    public List<Long> getAllCategoryIds(Long categoryId) {
        Category category = categoryRepository
                .findById(categoryId)
                .orElseThrow(() ->
                        new RuntimeException("Category not found")
                );
        List<Long> ids = new ArrayList<>();
        ids.add(category.getId());
        collectChildrenIds(category, ids);
        return ids;
    }

//    public List<Long> getAllCategoryIds(Long categoryId) {
//        Category category = categoryRepository
//                .findById(categoryId)
//                .orElseThrow(() ->
//                        new RuntimeException(
//                                "Category not found"
//                        )
//                );
//        List<Long> ids = new ArrayList<>();
//        collectChildrenIds(category, ids);
//        return ids;
//    }

    private void collectChildrenIds(Category category, List<Long> ids) {
        ids.add(category.getId());

        for (Category child : category.getChildren()) {
            collectChildrenIds(child, ids);
        }
    }
}
