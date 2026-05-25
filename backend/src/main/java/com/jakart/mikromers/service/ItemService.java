package com.jakart.mikromers.service;

import com.cloudinary.Cloudinary;
import com.jakart.mikromers.dto.BrandDto;
import com.jakart.mikromers.dto.UserItemsDto;
import com.jakart.mikromers.dto.UserItemsSimplifiedDto;
import com.jakart.mikromers.mapper.UserItemMapper;
import com.jakart.mikromers.model.Item;
import com.jakart.mikromers.model.types.ItemCondition;
import com.jakart.mikromers.repository.ItemRepository;
import com.jakart.mikromers.specification.ItemSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ItemService {

  private final Cloudinary cloudinary;
  private final ItemRepository itemRepository;
  private final CategoryService categoryService;

  public Page<UserItemsSimplifiedDto> getItems(
          Long id,
          String title,
          Double price,
          ItemCondition itemCondition,
          Long categoryId,
          List<Long> brandIds,
          Pageable pageable
  ){
      List<Long> categoryIds = null;
      if (categoryId != null) {
          categoryIds =
                  categoryService.getAllCategoryIds(
                          categoryId
                  );
      }

      return itemRepository
              .findAll(ItemSpecification.filter(id,title,price,itemCondition,categoryIds, brandIds), pageable)
              .map(UserItemMapper::toSimplifiedDto);
  }

  public Page<UserItemsDto> getItemsHeavy(
      Long id,
      String title,
      Double price,
      ItemCondition itemCondition,
      Long categoryId,
      List<Long> brandIds,
      Pageable pageable) {

      List<Long> categoryIds = null;
      if (categoryId != null) {
          categoryIds =
                  categoryService.getAllCategoryIds(
                          categoryId
                  );
      }

    return itemRepository
        .findAll(ItemSpecification.filter(id, title, price, itemCondition,categoryIds, brandIds), pageable)
        .map(UserItemMapper::toDto);
  }

  public UserItemsDto geItemsById(Long id) {
    Item item =
        itemRepository.findById(id).orElseThrow(() -> new RuntimeException("Item not found"));
    return UserItemMapper.toDto(item);
  }
  //    public String upload(MultipartFile file) {
  //        try {
  //            Map result =
  //                    cloudinary.uploader().upload(file.getBytes(), ObjectUtils.asMap("folder",
  // "items"));
  //
  //            return result.get("secure_url").toString();
  //        } catch (IOException e) {
  //            throw new RuntimeException("Image upload failed");
  //        }
  //    }
}
