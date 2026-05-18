package com.jakart.mikromers.repository;

import com.jakart.mikromers.model.Item;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ItemRepository extends JpaRepository<Item, Long> {}
