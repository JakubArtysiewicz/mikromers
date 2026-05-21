package com.jakart.mikromers.dto;

import com.jakart.mikromers.model.types.ItemCondition;
import java.util.List;

public record UserItemsDto(
    Long id,
    String title,
    String description,
    double price,
    List<String> imagesUrl,
    ItemCondition itemCondition,
    CategoryDto category) {}
