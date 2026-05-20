package com.jakart.mikromers.service;

import com.jakart.mikromers.dto.UserDto;
import com.jakart.mikromers.mapper.UserMapper;
import com.jakart.mikromers.model.User;
import com.jakart.mikromers.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;


    public Page<UserDto> getUsers(
            Long id,
            String name,
            String surname,
            String username,
            Pageable pageable
    ) {

        return userRepository.searchUsers(
                id,
                name,
                surname,
                username,
                pageable
        ).map(UserMapper::toDto);
    }

    public UserDto getUserById(Long id) {

        User user = userRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );

        return UserMapper.toDto(user);
    }
}