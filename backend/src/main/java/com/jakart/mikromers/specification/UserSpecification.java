package com.jakart.mikromers.specification;

import com.jakart.mikromers.model.User;
import org.springframework.data.jpa.domain.Specification;

public class UserSpecification {

  public static Specification<User> filter(Long id, String name, String surname, String username) {

    return (root, query, cb) -> {
      var predicate = cb.conjunction();

      // ID
      if (id != null) {

        predicate = cb.and(predicate, cb.equal(root.get("id"), id));
      }

      // NAME
      if (name != null && !name.isBlank()) {

        predicate =
            cb.and(
                predicate,
                cb.like(cb.lower(root.get("account").get("name")), "%" + name.toLowerCase() + "%"));
      }

      // SURNAME
      if (surname != null && !surname.isBlank()) {

        predicate =
            cb.and(
                predicate,
                cb.like(
                    cb.lower(root.get("account").get("surname")),
                    "%" + surname.toLowerCase() + "%"));
      }

      // USERNAME
      if (username != null && !username.isBlank()) {

        predicate =
            cb.and(
                predicate,
                cb.like(
                    cb.lower(root.get("account").get("username")),
                    "%" + username.toLowerCase() + "%"));
      }

      return predicate;
    };
  }
}
