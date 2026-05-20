package com.jakart.mikromers.repository;

import com.jakart.mikromers.dto.CategoryDto;
import com.jakart.mikromers.model.Item;
import com.jakart.mikromers.model.User;
import com.jakart.mikromers.model.types.ItemCondition;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ItemRepository extends JpaRepository<Item, Long> {
    @Query("""
    SELECT i FROM Item i
    WHERE (:id IS NULL OR i.id = :id)
    AND (:title IS NULL OR LOWER(i.title) LIKE LOWER(CONCAT('%', :title, '%')))
    AND (:price IS NULL OR i.price = :price)
    AND (:itemCondition IS NULL OR i.itemCondition = :itemCondition)
    AND (:categoryId IS NULL OR i.category.id = :categoryId)
""")
    Page<Item> searchItems(
            @Param("id") Long id,
            @Param("title") String title,
            @Param("price") Double price,
            @Param("itemCondition") ItemCondition itemCondition,
            @Param("categoryId") Long categoryId,
            Pageable pageable
    );
}
