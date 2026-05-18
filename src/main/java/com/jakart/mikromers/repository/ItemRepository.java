package com.jakart.mikromers.repository;

import com.jakart.mikromers.model.Item;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ItemRepository extends JpaRepository<Item, Long> {
    List<Item> findByUserId(Long id);
    Page<Item> findByUserId(Long id, Pageable pageable);
}
