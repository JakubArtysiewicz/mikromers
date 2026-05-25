package com.jakart.mikromers.mapper;

import com.jakart.mikromers.dto.BrandDto;
import com.jakart.mikromers.dto.UserItemsDto;
import com.jakart.mikromers.dto.UserItemsSimplifiedDto;
import com.jakart.mikromers.model.Item;
import com.jakart.mikromers.model.ItemImage;
import java.util.List;

public class UserItemMapper {
  public static UserItemsSimplifiedDto toSimplifiedDto(Item item){

      return new UserItemsSimplifiedDto(
        item.getId(),
              item.getTitle(),
              item.getPrice(),
              item.getMainImageUrl(),
              item.getItemCondition(),
              item.getCategory().getId(),
              item.getBrand() == null ? null: BrandMapper.toDto(item.getBrand()));
  }
  public static UserItemsDto toDto(Item item) {
    return new UserItemsDto(
        item.getId(),
        item.getTitle(),
        item.getDescription(),
        item.getPrice(),
        item.getImages() == null
            ? List.of()
            : item.getImages().stream().map(ItemImage::getImageUrl).toList(),
        item.getItemCondition(),
        item.getCategory() == null ? null : CategoryMapper.toDto(item.getCategory()));
  }
}
