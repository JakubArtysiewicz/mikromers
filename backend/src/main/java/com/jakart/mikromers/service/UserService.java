package com.jakart.mikromers.service;

import com.jakart.mikromers.dto.UserDetailedDto;
import com.jakart.mikromers.dto.UserDto;
import com.jakart.mikromers.dto.UserSimplifiedDto;
import com.jakart.mikromers.mapper.UserMapper;
import com.jakart.mikromers.model.User;
import com.jakart.mikromers.repository.UserRepository;
import com.jakart.mikromers.specification.UserSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

  private final UserRepository userRepository;

  public Page<UserSimplifiedDto> getUsers(
      Long id, String name, String surname, String username, Pageable pageable) {

    return userRepository
        .findAll(UserSpecification.filter(id, name, surname, username), pageable)
        .map(UserMapper::toSimplifiedDto);
  }

    public UserSimplifiedDto getUserById(Long id) {
        return userRepository.findById(id)
                .map(UserMapper::toSimplifiedDto)
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );
    }
    public UserDetailedDto getUserDetailsById(Long id){
      return userRepository.findById(id)
              .map(UserMapper::toDetailedDto)
              .orElseThrow(
                      () -> new RuntimeException("User not found")
              );
    }
}
