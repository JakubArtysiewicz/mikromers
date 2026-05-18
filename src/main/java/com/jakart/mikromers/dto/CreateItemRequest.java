package com.jakart.mikromers.dto;

import com.jakart.mikromers.model.types.ItemCondition;

public record CreateItemRequest(
    String title, String description, Double price, Long categoryId, ItemCondition itemCondition) {}
