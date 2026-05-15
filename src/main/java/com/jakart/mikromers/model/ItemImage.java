package com.jakart.mikromers.model;

import jakarta.persistence.*;

@Entity
public class ItemImage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String imageUrl;

    @ManyToOne
    @JoinColumn(name="item_id")
    private Item item;
}
