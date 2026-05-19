//package com.jakart.mikromers.service;
//
//import com.jakart.mikromers.model.Account;
//import com.jakart.mikromers.repository.AccountRepository;
//import lombok.RequiredArgsConstructor;
//import org.springframework.security.core.userdetails.UserDetails;
//import org.springframework.security.core.userdetails.UserDetailsService;
//import org.springframework.security.core.userdetails.UsernameNotFoundException;
//import org.springframework.stereotype.Service;
//
//@Service()
//@RequiredArgsConstructor
//public class AccountService implements UserDetailsService {
//
//  private final AccountRepository accountRepository;
//
//  @Override
//  public UserDetails loadUserByUsername(String usernameOrEmail) throws UsernameNotFoundException {
//
//    Account account =
//        accountRepository
//            .findByUsernameOrEmail(usernameOrEmail, usernameOrEmail)
//            .orElseThrow(() -> new UsernameNotFoundException("User not found"));
//
//    return org.springframework.security.core.userdetails.User.builder()
//        .username(account.getUsername())
//        .password(account.getPassword())
//        .roles(account.getRole().name())
//        .build();
//  }
//}
