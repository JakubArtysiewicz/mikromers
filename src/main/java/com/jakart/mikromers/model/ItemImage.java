package com.jakart.mikromers.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class ItemImage {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String imageUrl;

  private boolean mainImage;

  private Integer position;

  @ManyToOne
  @JoinColumn(name = "item_id")
  private Item item;
}
