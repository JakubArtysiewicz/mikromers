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

  @Column(length = 1000)
  private String bio;

  private String avatarUrl;

  @JoinColumn(name = "account_id")
  @OneToOne
  private Account account;

  @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
  private List<Item> items = new ArrayList<>();
}
