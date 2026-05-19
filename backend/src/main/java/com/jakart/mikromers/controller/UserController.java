//package com.jakart.mikromers.controller;
//
//import com.jakart.mikromers.dto.CreateUserRequest;
//import com.jakart.mikromers.dto.UserDto;
//import com.jakart.mikromers.model.Item;
//import com.jakart.mikromers.model.User;
//import com.jakart.mikromers.repository.ItemRepository;
//import com.jakart.mikromers.repository.UserRepository;
//import com.jakart.mikromers.service.UserService;
//import lombok.RequiredArgsConstructor;
//import org.springframework.data.domain.Page;
//import org.springframework.data.domain.PageRequest;
//import org.springframework.data.domain.Pageable;
//import org.springframework.stereotype.Controller;
//import org.springframework.ui.Model;
//import org.springframework.web.bind.annotation.*;
//
//@Controller
//@RequiredArgsConstructor
//public class UserController {
//
//    private final UserService userService;
//    private final UserRepository userRepository;
//    private final ItemRepository itemRepository;
//
//    @GetMapping("/users")
//    public String users(
//            @RequestParam(required = false) Long id,
//            @RequestParam(required = false) String name,
//            @RequestParam(required = false) String surname,
//            @RequestParam(required = false) String username,
//            @RequestParam(defaultValue = "0") int page,
//            Model model) {
//        if (id == null && name == null && surname == null && username == null) {
//
//            return "redirect:/users?id=&name=&surname=&username=";
//        }
//        Page<UserDto> usersPage =
//                userService.searchUsers(id, name, surname, username, PageRequest.of(page, 50));
//
//        model.addAttribute("users", usersPage.getContent());
//        model.addAttribute("currentPage", page);
//        model.addAttribute("totalPages", usersPage.getTotalPages());
//        model.addAttribute("id", id);
//        model.addAttribute("name", name);
//        model.addAttribute("surname", surname);
//        model.addAttribute("username", username);
//        return "users";
//    }
//
//    @GetMapping("/users/{id}")
//    public String user(Model model, @PathVariable Long id) {
//        model.addAttribute("user", userService.getUserById(id));
//        return "user";
//    }
//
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
//
//    @GetMapping("/user/add")
//    public String addUserView(Model model) {
//        model.addAttribute("user", new CreateUserRequest());
//        return "add-user";
//    }
//
//    @PostMapping("/user/add")
//    public String addUser(@ModelAttribute CreateUserRequest request) {
//        userService.createUser(request);
//        return "redirect:/users?id=&name=&surname=&username=";
//    }
//}
