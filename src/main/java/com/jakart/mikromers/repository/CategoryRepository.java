package com.jakart.mikromers.repository;

import com.jakart.mikromers.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Long> {}
