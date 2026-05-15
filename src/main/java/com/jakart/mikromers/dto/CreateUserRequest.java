package com.jakart.mikromers.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class CreateUserRequest {
  private String name;
  private String surname;
  private String username;
  private String email;
  private String password;
}
