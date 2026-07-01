package com.example.lubimy_czytac_sql.repository;

import com.example.lubimy_czytac_sql.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookRepository extends JpaRepository<Book, Long> {
}