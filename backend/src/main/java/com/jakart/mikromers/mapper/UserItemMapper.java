package com.jakart.mikromers.mapper;

import com.jakart.mikromers.dto.UserItemsDto;
import com.jakart.mikromers.model.Item;
import com.jakart.mikromers.model.ItemImage;

import java.util.List;

public class UserItemMapper {

    public static UserItemsDto toDto(Item item) {
        return new UserItemsDto(
                item.getId(),
                item.getTitle(),
                item.getDescription(),
                item.getPrice(),
                item.getImages() == null
                        ? List.of()
                        : item.getImages()
                        .stream()
                        .map(ItemImage::getImageUrl)
                        .toList(),
                item.getItemCondition(),
                item.getCategory() == null
                        ? null
                        : CategoryMapper.toDto(item.getCategory())
        );
    }
}