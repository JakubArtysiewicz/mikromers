package com.jakart.mikromers.repository;

import com.jakart.mikromers.model.Brand;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BrandRepository extends JpaRepository<Brand, Long> {
}
