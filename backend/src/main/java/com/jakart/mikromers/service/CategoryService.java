package com.jakart.mikromers.service;

import com.jakart.mikromers.model.Category;
import com.jakart.mikromers.repository.CategoryRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryService {
    private final CategoryRepository categoryRepository;
    public List<Long> getAllCategoryIds(Long categoryId) {

        Category category = categoryRepository
                .findById(categoryId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Category not found"
                        )
                );

        List<Long> ids = new ArrayList<>();

        collectChildrenIds(category, ids);

        return ids;
    }

    private void collectChildrenIds(Category category, List<Long> ids) {
        ids.add(category.getId());

        for (Category child : category.getChildren()) {

            collectChildrenIds(child, ids);
        }
    }

}
