package com.jakart.mikromers.view;

import com.jakart.mikromers.dto.CreateUserRequest;
import com.jakart.mikromers.dto.UserDto;
import com.jakart.mikromers.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequiredArgsConstructor
public class UserViewController {

  private final UserService userService;

  @GetMapping("/users")
  public String users(
      @RequestParam(required = false) Long id,
      @RequestParam(required = false) String name,
      @RequestParam(required = false) String surname,
      @RequestParam(required = false) String nickname,
      @RequestParam(defaultValue = "0") int page,
      Model model) {
      Page<UserDto> usersPage =
      userService.searchUsers(id,name,surname,nickname, PageRequest.of(page,50));

    model.addAttribute("users", usersPage.getContent());
    model.addAttribute("currentPage",page);
    model.addAttribute("totalPages",usersPage.getTotalPages());
    model.addAttribute("id", id);
    model.addAttribute("name", name);
    model.addAttribute("surname", surname);
    model.addAttribute("nickname", nickname);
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
    return "redirect:/users?id=&name=&surname=&nickname=";
  }
}
