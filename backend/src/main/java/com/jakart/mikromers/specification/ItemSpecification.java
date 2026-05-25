package com.jakart.mikromers.specification;

import com.jakart.mikromers.dto.BrandDto;
import com.jakart.mikromers.model.Item;
import com.jakart.mikromers.model.types.ItemCondition;
import org.springframework.data.jpa.domain.Specification;

import java.util.List;

public class ItemSpecification {


    public static Specification<Item> filter(
            Long id, String title, Double price, ItemCondition itemCondition, List<Long> categoryIds, List<Long> brandIds) {

        return (root, query, cb) -> {
            var predicate = cb.conjunction();

            if (id != null) {
                predicate = cb.and(predicate, cb.equal(root.get("id"), id));
            }

            if (title != null && !title.isBlank()) {
                predicate =
                        cb.and(
                                predicate, cb.like(cb.lower(root.get("title")), "%" + title.toLowerCase() + "%"));
            }

            if (price != null) {
                predicate = cb.and(predicate, cb.equal(root.get("price"), price));
            }

            if (itemCondition != null) {
                predicate = cb.and(predicate, cb.equal(root.get("itemCondition"), itemCondition));
            }

            if (categoryIds != null && !categoryIds.isEmpty()) {

                predicate = cb.and(
                        predicate,

                        root.get("category")
                                .get("id")
                                .in(categoryIds)
                );
            }
            if (brandIds != null && !brandIds.isEmpty()) {
                predicate = cb.and(
                        predicate,
                        root.get("brand")
                                .get("id")
                                .in(brandIds)
                );
            }
            return predicate;
        };
    }
}
