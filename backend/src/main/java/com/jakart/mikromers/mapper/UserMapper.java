package com.jakart.mikromers.mapper;

import com.jakart.mikromers.dto.UserDto;
import com.jakart.mikromers.dto.UserItemsDto;
import com.jakart.mikromers.model.ItemImage;
import com.jakart.mikromers.model.User;

public class UserMapper {
    public static UserDto toDto(User user) {
        return new UserDto(
                user.getId(),
                user.getAccount().getName(),
                user.getAccount().getSurname(),
                user.getAccount().getUsername(),
                user.getItems().stream().map(
                        item -> new UserItemsDto(
                                item.getId(),
                                item.getTitle(),
                                item.getDescription(),
                                item.getPrice(),
                                item.getImages().stream().map(ItemImage::getImageUrl).toList(),
                                item.getItemCondition(),
                                CategoryMapper.toDto(item.getCategory())
                        )
                ).toList()
        );
    }
}
