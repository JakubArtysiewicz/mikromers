//package com.jakart.mikromers.service;
//
//import com.jakart.mikromers.dto.CreateUserRequest;
//import com.jakart.mikromers.dto.UserDto;
//import com.jakart.mikromers.dto.UserItemsDto;
//import com.jakart.mikromers.mapper.CategoryMapper;
//import com.jakart.mikromers.model.Account;
//import com.jakart.mikromers.model.ItemImage;
//import com.jakart.mikromers.model.User;
//import com.jakart.mikromers.model.types.AccountRole;
//import com.jakart.mikromers.repository.AccountRepository;
//import com.jakart.mikromers.repository.UserRepository;
//import java.util.List;
//import lombok.RequiredArgsConstructor;
//import org.springframework.data.domain.Page;
//import org.springframework.data.domain.Pageable;
//import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.stereotype.Service;
//
//@Service
//@RequiredArgsConstructor
//public class UserService {
//
//  private final UserRepository userRepository;
//  private final AccountRepository accountRepository;
//  private final PasswordEncoder passwordEncoder;
//  private final CategoryMapper categoryMapper;
//
//  public List<User> getAllUsers() {
//    return userRepository.findAll();
//  }
//
//  public List<UserDto> getAllUsersToView() {
//    return userRepository.findAll().stream()
//        .map(
//            user ->
//                new UserDto(
//                    user.getId(),
//                    user.getAccount().getName(),
//                    user.getAccount().getSurname(),
//                    user.getAccount().getUsername(),
//                    List.of()))
//        .toList();
//  }
//
//  public UserDto getUserById(Long id) {
//    User user = userRepository.findById(id).orElseThrow();
//    return new UserDto(
//        user.getId(),
//        user.getAccount().getName(),
//        user.getAccount().getSurname(),
//        user.getAccount().getUsername(),
//        user.getItems().stream()
//            .map(
//                item ->
//                    new UserItemsDto(
//                        item.getId(),
//                        item.getTitle(),
//                        item.getDescription(),
//                        item.getPrice(),
//                        item.getImages().stream().map(ItemImage::getImageUrl).toList(),
//                        item.getItemCondition(),
//                        categoryMapper.map(item.getCategory())))
//            .toList());
//  }
//
//  public void createUser(CreateUserRequest request) {
//
//    if (accountRepository.existsByUsername(request.getUsername())) {
//      throw new RuntimeException("Username already exists");
//    }
//
//    if (accountRepository.existsByEmail(request.getEmail())) {
//      throw new RuntimeException("Email already exists");
//    }
//    Account account = new Account();
//    account.setUsername(request.getUsername());
//    account.setPassword(passwordEncoder.encode(request.getPassword()));
//    account.setName(request.getName());
//    account.setSurname(request.getSurname());
//    account.setEmail(request.getEmail());
//    account.setRole(AccountRole.USER);
//
//    accountRepository.save(account);
//
//    User user = new User();
//    user.setAccount(account);
//
//    userRepository.save(user);
//  }
//
//  public Page<UserDto> searchUsers(
//      Long id, String name, String surname, String username, Pageable pageable) {
//
//    return userRepository
//        .searchUsers(id, name, surname, username, pageable)
//        .map(
//            user ->
//                new UserDto(
//                    user.getId(),
//                    user.getAccount().getName(),
//                    user.getAccount().getSurname(),
//                    user.getAccount().getUsername(),
//                    List.of()));
//  }
//}
