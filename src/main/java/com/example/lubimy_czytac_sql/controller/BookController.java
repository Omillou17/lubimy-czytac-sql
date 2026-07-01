package com.example.lubimy_czytac_sql.controller;

import com.example.lubimy_czytac_sql.model.Author;
import com.example.lubimy_czytac_sql.model.Book;
import com.example.lubimy_czytac_sql.repository.AuthorRepository;
import com.example.lubimy_czytac_sql.repository.BookRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
@CrossOrigin
public class BookController {

    private final BookRepository bookRepository;
    private final AuthorRepository authorRepository;

    public BookController(BookRepository bookRepository, AuthorRepository authorRepository) {
        this.bookRepository = bookRepository;
        this.authorRepository = authorRepository;
    }

    @GetMapping
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    @PostMapping
    public Book addBook(@RequestBody BookRequest request) {
        Author author = authorRepository.findById(request.authorId())
                .orElseThrow(() -> new RuntimeException("Author not found"));

        Book book = new Book();
        book.setTitle(request.title());
        book.setGenre(request.genre());
        book.setPublicationYear(request.publicationYear());
        book.setRating(request.rating());
        book.setAuthor(author);

        return bookRepository.save(book);
    }

    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Long id, @RequestBody BookRequest request) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        Author author = authorRepository.findById(request.authorId())
                .orElseThrow(() -> new RuntimeException("Author not found"));

        book.setTitle(request.title());
        book.setGenre(request.genre());
        book.setPublicationYear(request.publicationYear());
        book.setRating(request.rating());
        book.setAuthor(author);

        return bookRepository.save(book);
    }

    @DeleteMapping("/{id}")
    public void deleteBook(@PathVariable Long id) {
        bookRepository.deleteById(id);
    }

    public record BookRequest(
            String title,
            String genre,
            Integer publicationYear,
            Integer rating,
            Long authorId
    ) {
    }
}