package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.CreateItemRequest;
import com.jakart.mikromers.model.Category;
import com.jakart.mikromers.model.Item;
import com.jakart.mikromers.model.ItemImage;
import com.jakart.mikromers.repository.CategoryRepository;
import com.jakart.mikromers.repository.ItemRepository;
import com.jakart.mikromers.service.ItemService;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

@Controller
@RequiredArgsConstructor
public class ItemController {

  private final ItemRepository itemRepository;
  private final CategoryRepository categoryRepository;
  private final ItemService itemService;

  @GetMapping("/items/create")
  public String createPage(Model model) {

    model.addAttribute("categories", categoryRepository.findAll());

    model.addAttribute("request", new CreateItemRequest(null, null, null, null, null));

    return "create-item";
  }

  @PostMapping("/items/create")
  public String createItem(
      @ModelAttribute CreateItemRequest request,
      @RequestParam("images") List<MultipartFile> images) {

    Category category = categoryRepository.findById(request.categoryId()).orElseThrow();

    Item item = new Item();

    item.setTitle(request.title());
    item.setDescription(request.description());
    item.setPrice(request.price());
    item.setCategory(category);
    item.setItemCondition(request.itemCondition());

    List<ItemImage> itemImages = new ArrayList<>();

    for (int i = 0; i < images.size(); i++) {

      MultipartFile file = images.get(i);

      String imageUrl = itemService.upload(file);

      ItemImage image = new ItemImage();

      image.setImageUrl(imageUrl);
      image.setItem(item);
      image.setPosition(i);

      if (i == 0) {
        image.setMainImage(true);
      }

      itemImages.add(image);
    }

    item.setImages(itemImages);

    itemRepository.save(item);

    return "redirect:/";
  }
}
