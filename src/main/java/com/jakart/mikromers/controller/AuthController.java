package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.CreateUserRequest;
import com.jakart.mikromers.service.UserService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
public class AuthController {
    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }


    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/register")
    public String registerPage(Model model) {
        model.addAttribute("request", new CreateUserRequest());
        return "register";
    }

    @PostMapping("/register")
    public String register(@ModelAttribute CreateUserRequest request) {
        userService.createUser(request);
        return "redirect:/login?registered";
    }

}
