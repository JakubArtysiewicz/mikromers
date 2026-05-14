package com.jakart.mikromers.service;

import com.jakart.mikromers.model.Account;
import com.jakart.mikromers.repository.AccountRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service()
@Slf4j
@RequiredArgsConstructor
public class AccountService implements UserDetailsService {

  private final AccountRepository accountRepository;

  @Override
  public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

    log.info("LOGIN ATTEMPT {}", username);

    Account account =
        accountRepository
            .findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("User not found"));

    BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    log.info(account.getPassword());

    log.info("MATCHES: {}", encoder.matches("admin", account.getPassword()));

    return org.springframework.security.core.userdetails.User.builder()
        .username(account.getUsername())
        .password(account.getPassword())
        .roles(account.getRole().name())
        .build();
  }
}
