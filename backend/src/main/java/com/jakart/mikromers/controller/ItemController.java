package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.CategoryBreadcrumbDto;
import com.jakart.mikromers.dto.UserItemsDto;
import com.jakart.mikromers.dto.UserItemsSimplifiedDto;
import com.jakart.mikromers.model.types.ItemCondition;
import com.jakart.mikromers.service.CategoryService;
import com.jakart.mikromers.service.ItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
@RequiredArgsConstructor
public class ItemController {

    private final ItemService itemService;
    private final CategoryService categoryService;

    @GetMapping
    public Page<UserItemsSimplifiedDto> getItems(
            @RequestParam(required = false) Long id,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) Double price,
            @RequestParam(required = false) ItemCondition itemCondition,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) List<Long> brandIds,
            Pageable pageable) {
        return itemService.getItems(id, title, price, itemCondition, categoryId, brandIds, pageable);
    }



    @GetMapping("/heavy")
    public Page<UserItemsDto> getItemsHeavy(
            @RequestParam(required = false) Long id,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) Double price,
            @RequestParam(required = false) ItemCondition itemCondition,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) List<Long> brandIds,
            Pageable pageable) {
        return itemService.getItemsHeavy(id, title, price, itemCondition, categoryId, brandIds, pageable);
    }

    @GetMapping("/{id}")
    public UserItemsDto getItemByIdSearch(@PathVariable("id") Long id) {
        return itemService.geItemsById(id);
    }

    @GetMapping("{id}/breadcrumb")
    public List<CategoryBreadcrumbDto> getItemBreadcrumbByItemId(@PathVariable("id") Long id) {
        Long categoryIdByItemId = itemService.geItemsById(id).category().id();
        return categoryService.getBreadcrumbs(categoryIdByItemId);
    }

}
