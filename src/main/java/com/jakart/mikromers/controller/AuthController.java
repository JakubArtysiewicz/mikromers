package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.CreateUserRequest;
import com.jakart.mikromers.repository.AccountRepository;
import com.jakart.mikromers.service.UserService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.Locale;

@Controller
public class AuthController {
    private final UserService userService;
    private final AccountRepository accountRepository;

    public AuthController(UserService userService, AccountRepository accountRepository) {
        this.userService = userService;
        this.accountRepository = accountRepository;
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
    public String register(
            @Valid @ModelAttribute("request") CreateUserRequest request,
            BindingResult result,
            RedirectAttributes redirectAttributes
    ) {

        if (accountRepository.existsByUsername(request.getUsername())){
            result.rejectValue(
                    "username",
                    "username.exists",
                    "Username already exists"
            );
        }

        if (accountRepository.existsByEmail(request.getEmail())){
            result.rejectValue(
                    "email",
                    "email.exists",
                    "Email already exists"
            );
        }

        if (result.hasErrors()) {
            return "register";
        }

        userService.createUser(request);

        redirectAttributes.addFlashAttribute(
                "success",
                "Account created successfully. You can log in now."
        );

        return "redirect:/login";
    }

}
