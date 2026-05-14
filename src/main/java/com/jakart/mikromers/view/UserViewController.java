package com.jakart.mikromers.view;

import com.jakart.mikromers.dto.CreateUserRequest;
import com.jakart.mikromers.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
@RequiredArgsConstructor
public class UserViewController {

  private final UserService userService;

  @GetMapping("/users")
  public String users(Model model) {
    model.addAttribute("users", userService.getAllUsersToView());
    return "users";
  }

  @GetMapping("/users/{id}")
  public String user(Model model, @PathVariable Long id) {
    model.addAttribute("user", userService.getUserById(id));
    return "user";
  }

  @GetMapping("/user/add")
  public String addUserView(Model model) {
    Model user = model.addAttribute("user", new CreateUserRequest());
    return "add-user";
  }

  @PostMapping("/user/add")
  public String addUser(@ModelAttribute CreateUserRequest request) {
    userService.createUser(request);
    return "redirect:/users";
  }
}
