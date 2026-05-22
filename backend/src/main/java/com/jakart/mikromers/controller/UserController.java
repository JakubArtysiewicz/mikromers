package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.UserDetailedDto;
import com.jakart.mikromers.dto.UserDto;
import com.jakart.mikromers.dto.UserSimplifiedDto;
import com.jakart.mikromers.service.UserService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

  private final UserService userService;

  public UserController(UserService userService) {
    this.userService = userService;
  }

  @GetMapping
  public Page<UserSimplifiedDto> getUsers(
      @RequestParam(required = false) Long id,
      @RequestParam(defaultValue = "") String name,
      @RequestParam(defaultValue = "") String surname,
      @RequestParam(defaultValue = "") String username,
      @PageableDefault(size = 50) Pageable pageable) {
    return userService.getUsers(id, name, surname, username, pageable);
  }

//  @GetMapping("/{id}")
//  public UserSimplifiedDto getUserById(@PathVariable Long id) {
//    return userService.getUserById(id);
//  }

  @GetMapping("/{id}")
    public UserDetailedDto getUserDetailsById(@PathVariable Long id){
      return userService.getUserDetailsById(id);
  }
}
