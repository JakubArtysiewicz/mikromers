package com.jakart.mikromers.view;

import com.jakart.mikromers.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
@RequiredArgsConstructor
public class UserViewController {

  private final UserService userService;

  @GetMapping("/users-view")
  public String users(Model model) {

    model.addAttribute("users", userService.getAllUsersToView());

    return "users";
  }
}
