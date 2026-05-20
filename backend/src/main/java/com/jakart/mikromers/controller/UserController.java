package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.UserDto;
import com.jakart.mikromers.mapper.UserMapper;
import com.jakart.mikromers.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping
    public Page<UserDto> getUsers(
            @RequestParam(required = false) Long id,
            @RequestParam(defaultValue = "") String name,
            @RequestParam(defaultValue = "") String surname,
            @RequestParam(defaultValue = "") String username,
            @PageableDefault(size = 50)
            Pageable pageable
    ){
        return userRepository.searchUsers(
                id,
                name,
                surname,
                username,
                pageable
        ).map(UserMapper::toDto);
    }
}