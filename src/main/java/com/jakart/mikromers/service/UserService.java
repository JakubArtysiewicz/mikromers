package com.jakart.mikromers.service;

import com.jakart.mikromers.dto.CreateUserRequest;
import com.jakart.mikromers.dto.UserDto;
import com.jakart.mikromers.dto.UserItemsDto;
import com.jakart.mikromers.model.User;
import com.jakart.mikromers.repository.UserRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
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

  public UserDto getUserById(Long id) {
    User user = userRepository.findById(id).orElseThrow();
    return new UserDto(
        user.getId(),
        user.getName(),
        user.getSurname(),
        user.getNickname(),
        user.getItems().stream()
            .map(
                item ->
                    new UserItemsDto(
                        item.getId(), item.getName(), item.getPrice(), item.getItemType()))
            .toList());
  }

  public void createUser(CreateUserRequest request) {
    User user = new User();
    user.setName(request.getName());
    user.setSurname(request.getSurname());
    user.setNickname(request.getNickname());

    userRepository.save(user);
  }

  public Page<UserDto> searchUsers(
      Long id, String name, String surname, String nickname, Pageable pageable) {

    return userRepository
        .searchUsers(id, name, surname, nickname, pageable)
        .map(
            user ->
                new UserDto(
                    user.getId(),
                    user.getName(),
                    user.getSurname(),
                    user.getNickname(),
                    List.of()));
  }
}
