package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.CategoryBreadcrumbDto;
import com.jakart.mikromers.dto.CategoryMenuBreadcrumbDto;
import com.jakart.mikromers.service.CategoryService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/category")
@AllArgsConstructor
public class CategoryController {
    private final CategoryService categoryService;

    @GetMapping("category-menu")
    public List<CategoryMenuBreadcrumbDto> getCategoryBreadcrumbToCategoryMenu(){
        return categoryService.getBreadcrumbsToMenu();
    }

    @GetMapping("{id}/breadcrumb")
    public List<CategoryBreadcrumbDto> getItemBreadcrumbByCategoryId(@PathVariable("id") Long id){
        return categoryService.getBreadcrumbs(id);
    }
}
