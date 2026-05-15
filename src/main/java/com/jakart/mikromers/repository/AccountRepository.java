package com.jakart.mikromers.repository;

import com.jakart.mikromers.model.Account;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccountRepository extends JpaRepository<Account, Long> {

  Optional<Account> findByUsername(String username);

  Optional<Account> findByUsernameOrEmail(String username, String email);
  
  boolean existsByUsername(String username);
  boolean existsByEmail(String email);
}
