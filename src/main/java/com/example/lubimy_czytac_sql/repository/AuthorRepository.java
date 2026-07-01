package com.example.lubimy_czytac_sql.repository;

import com.example.lubimy_czytac_sql.model.Author;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthorRepository extends JpaRepository<Author, Long> {
}