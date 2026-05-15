package com.jakart.mikromers.dto;

import com.jakart.mikromers.model.types.ItemType;

public record UserItemsDto(Long id, String title, double price, ItemType itemType) {}
