package com.jakart.mikromers.service;

import com.jakart.mikromers.dto.UserDto;
import com.jakart.mikromers.model.User;
import com.jakart.mikromers.repository.UserRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

  private final UserRepository userRepository;

  public List<User> getAllUsers() {
    return userRepository.findAll();
  }

  public List<UserDto> getAllUsersToView() {
    return userRepository.findAll().stream()
        .map(
            user ->
                new UserDto(
                    user.getId(), user.getName(), user.getSurname(), user.getNickname(), List.of()))
        .toList();
  }

  public User createUSer(String nickname, String name, String surname) {
    return userRepository.save(new User(nickname, name, surname));
  }
}
