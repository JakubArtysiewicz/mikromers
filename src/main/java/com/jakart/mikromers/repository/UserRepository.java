package com.jakart.mikromers.repository;

import com.jakart.mikromers.model.User;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface UserRepository extends JpaRepository<User, Long> {

    @Query("""
        SELECT u FROM User u
        WHERE
            (:id IS NULL OR u.id = :id)
        AND
            LOWER(u.name) LIKE LOWER(CONCAT('%', :name, '%'))
        AND
            LOWER(u.surname) LIKE LOWER(CONCAT('%', :surname, '%'))
        AND
            LOWER(u.nickname) LIKE LOWER(CONCAT('%', :nickname, '%'))
        """)
    Page<User> searchUsers(

            @Param("id")
            Long id,

            @Param("name")
            String name,

            @Param("surname")
            String surname,

            @Param("nickname")
            String nickname,

            Pageable pagable
    );

}
