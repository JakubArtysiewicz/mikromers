package com.jakart.mikromers.repository;

import com.jakart.mikromers.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
  Long Id(Long id);
}
