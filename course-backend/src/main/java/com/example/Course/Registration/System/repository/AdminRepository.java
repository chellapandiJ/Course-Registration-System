package com.example.Course.Registration.System.repository;

import com.example.Course.Registration.System.model.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AdminRepository  extends JpaRepository<Admin, Integer> {

    Optional<Admin> findByUsername(String username);

}
