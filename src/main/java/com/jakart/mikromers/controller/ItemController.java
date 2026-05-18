package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.CreateItemRequest;
import com.jakart.mikromers.model.Category;
import com.jakart.mikromers.model.Item;
import com.jakart.mikromers.model.ItemImage;
import com.jakart.mikromers.model.User;
import com.jakart.mikromers.repository.CategoryRepository;
import com.jakart.mikromers.repository.ItemRepository;
import com.jakart.mikromers.repository.UserRepository;
import com.jakart.mikromers.service.ItemService;

import java.util.ArrayList;
import java.util.List;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@Controller
@RequiredArgsConstructor
public class ItemController {

    private final UserRepository userRepository;
    private final ItemRepository itemRepository;
    private final CategoryRepository categoryRepository;
    private final ItemService itemService;
//
//    @GetMapping("/me/items")
//    public String myItems(Authentication authentication) {
//
//        String username = authentication.getName();
//
//        User user = userRepository
//                .findByAccountUsername(username)
//                .orElseThrow();
//
//        return "redirect:/user/" + user.getId() + "/items";
//    }

    @GetMapping("/items/{id}")
    public String itemPage(
            @PathVariable Long id,
            Model model
    ) {

        Item item = itemRepository
                .findById(id)
                .orElseThrow();

        model.addAttribute("item", item);

        return "item";
    }

//    @GetMapping("/user/{id}")
//    public String userProfile(
//            @PathVariable Long id,
//            Model model
//    ) {
//        User user = userRepository.findById(id)
//                .orElseThrow();
//        List<Item> items = itemRepository.findByUserId(id);
//        model.addAttribute("user", user);
//        return "user-profile";
//    }

//    @GetMapping("/user/{id}")
//    public String userProfile(
//            @PathVariable Long id,
//            @RequestParam(defaultValue = "0") int page,
//            Model model
//    ) {
//
//        User user = userRepository.findById(id)
//                .orElseThrow();
//
//        Pageable pageable = PageRequest.of(page, 10);
//
//        Page<Item> itemsPage = itemRepository.findByUserId(id, pageable);
//
//        model.addAttribute("user", user);
//        model.addAttribute("itemsPage", itemsPage);
//
//        return "user-details";
//    }


    @GetMapping("/items/create")
    public String createPage(Model model) {

        model.addAttribute("categories", categoryRepository.findAll());

        model.addAttribute("request", new CreateItemRequest(null, null, null, null, null));

        return "create-item";
    }

    @PostMapping("/items/create")
    public String createItem(
            @ModelAttribute CreateItemRequest request,
            @RequestParam("images") List<MultipartFile> images,
            Authentication authentication
    ) {

        String username = authentication.getName();

        User user = userRepository
                .findByAccountUsername(username)
                .orElseThrow();

        Category category = categoryRepository
                .findById(request.categoryId())
                .orElseThrow();

        Item item = new Item();

        item.setTitle(request.title());
        item.setDescription(request.description());
        item.setPrice(request.price());
        item.setCategory(category);
        item.setItemCondition(request.itemCondition());

        item.setUser(user);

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

        return "redirect:/user/" + user.getId() + "/items";
    }

}
