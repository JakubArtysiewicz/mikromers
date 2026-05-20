package com.jakart.mikromers.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;

import java.io.IOException;
import java.util.Map;

import com.jakart.mikromers.dto.CategoryDto;
import com.jakart.mikromers.dto.UserItemsDto;
import com.jakart.mikromers.mapper.UserItemMapper;
import com.jakart.mikromers.model.types.ItemCondition;
import com.jakart.mikromers.repository.ItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class ItemService {

    private final Cloudinary cloudinary;
    private final ItemRepository itemRepository;

    public Page<UserItemsDto> getItems(
            Long id,
            String title,
            Double price,
            ItemCondition itemCondition,
            Long categoryId,
            Pageable pageable
    ) {
        return itemRepository.searchItems(
                id,
                title,
                price,
                itemCondition,
                categoryId,
                pageable
        ).map(UserItemMapper::toDto);
    }
//    public String upload(MultipartFile file) {
//        try {
//            Map result =
//                    cloudinary.uploader().upload(file.getBytes(), ObjectUtils.asMap("folder", "items"));
//
//            return result.get("secure_url").toString();
//        } catch (IOException e) {
//            throw new RuntimeException("Image upload failed");
//        }
//    }
}
