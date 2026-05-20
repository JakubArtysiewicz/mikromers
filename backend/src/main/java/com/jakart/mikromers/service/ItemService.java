package com.jakart.mikromers.service;

import com.cloudinary.Cloudinary;
import com.jakart.mikromers.dto.UserItemsDto;
import com.jakart.mikromers.mapper.UserItemMapper;
import com.jakart.mikromers.model.types.ItemCondition;
import com.jakart.mikromers.repository.ItemRepository;
import com.jakart.mikromers.specification.ItemSpecification;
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
        return itemRepository.findAll(
                ItemSpecification.filter(
                        id,
                        title,
                        price,
                        itemCondition,
                        categoryId
                ),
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
