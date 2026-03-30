package com.example.server;

import java.sql.Connection;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@RestController
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class ServerApplication {

    @Autowired
    private StudentRepository repo;

    public static void main(String[] args) {
        SpringApplication.run(ServerApplication.class, args);
    }

    @GetMapping("/home")
    public String home() {
        return "Backend Running ✅";
    }

    @PostMapping("/register")
    public String register(@RequestBody Student student) {
        repo.save(student);
        return "Student Saved Successfully ✅";
    }

    @GetMapping("/students")
    public java.util.List<Student> getStudents() {
        return repo.findAll();
    }
}