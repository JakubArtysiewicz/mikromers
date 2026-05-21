package com.jakart.mikromers.model;

import com.jakart.mikromers.model.types.Gender;
import com.jakart.mikromers.model.types.ItemCondition;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "items")
public class Item {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String title;

  @Column(length = 2000)
  private String description;

  private double price;

  @ManyToOne
  @JoinColumn(name = "user_id")
  private User user;

  @Enumerated(EnumType.STRING)
  private ItemCondition itemCondition;

  @OneToMany(mappedBy = "item", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<ItemImage> images = new ArrayList<>();

  @Enumerated(EnumType.STRING)
  private Gender gender;

  @ManyToOne private Category category;

  public String getMainImageUrl() {
    return images.stream()
        .filter(ItemImage::isMainImage)
        .map(ItemImage::getImageUrl)
        .findFirst()
        .orElse(null);
  }
}
