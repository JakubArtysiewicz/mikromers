package com.jakart.mikromers.dto;

import com.jakart.mikromers.model.types.ItemType;

public record UserItemsDto(Long id, String name, double price, ItemType itemType) {}
