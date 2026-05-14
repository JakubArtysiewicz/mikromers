package com.jakart.mikromers.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "users")
public class User {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String email;
  private String nickname;
  private String name;
  private String surname;

  @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
  private List<Item> items = new ArrayList<>();

  public User(String nickname, String name, String surname) {
    this.nickname = nickname;
    this.name = name;
    this.surname = surname;
  }
}
