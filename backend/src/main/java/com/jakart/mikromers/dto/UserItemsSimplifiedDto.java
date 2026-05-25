package com.jakart.mikromers.dto;

import com.jakart.mikromers.model.types.ItemCondition;

public record UserItemsSimplifiedDto(
        Long id,
        String title,
        double price,
        String mainImageUrl,
        ItemCondition itemCondition,
        Long categoryId,
        BrandDto brand
        ) {
}
