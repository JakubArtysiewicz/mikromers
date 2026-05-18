package com.jakart.mikromers.model;

import com.jakart.mikromers.model.types.AccountRole;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "accounts")
public class Account {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String username;
  private String email;
  private String password;
  private String name;
  private String surname;

  @Enumerated(EnumType.STRING)
  private AccountRole role;
}
