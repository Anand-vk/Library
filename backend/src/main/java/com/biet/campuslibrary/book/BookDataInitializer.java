package com.biet.campuslibrary.book;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class BookDataInitializer implements CommandLineRunner {

    private final BookRepository bookRepository;

    public BookDataInitializer(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    @Override
    public void run(String... args) {
        if (bookRepository.count() == 0) {
            bookRepository.saveAll(List.of(
                    new Book("Clean Code", "Robert C. Martin", "Software Engineering",
                            "9780132350884", 8, 5),
                    new Book("Computer Networks", "Andrew S. Tanenbaum", "Computer Networks",
                            "9780132126953", 6, 3),
                    new Book("Database System Concepts", "Abraham Silberschatz", "Database Systems",
                            "9780078022159", 5, 2),
                    new Book("Introduction to Algorithms", "Thomas H. Cormen", "Algorithms",
                            "9780262046305", 4, 1)
            ));
        }
    }
}
