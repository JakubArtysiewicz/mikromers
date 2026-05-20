package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.UserItemsDto;
import com.jakart.mikromers.model.types.ItemCondition;
import com.jakart.mikromers.service.ItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/items")
@RequiredArgsConstructor
public class ItemController {

    private final ItemService itemService;

    @GetMapping
    public Page<UserItemsDto> getItems(
            @RequestParam(required = false) Long id,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) Double price,
            @RequestParam(required = false) ItemCondition itemCondition,
            @RequestParam(required = false) Long categoryId,
            Pageable pageable
    ) {
        return itemService.getItems(
                id,
                title,
                price,
                itemCondition,
                categoryId,
                pageable
        );
    }
}