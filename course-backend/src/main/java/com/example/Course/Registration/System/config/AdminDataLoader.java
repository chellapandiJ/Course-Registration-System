package com.example.Course.Registration.System.config;


import com.example.Course.Registration.System.model.Admin;
import com.example.Course.Registration.System.repository.AdminRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminDataLoader {

    @Bean
    public CommandLineRunner createAdmin(
            AdminRepository repository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            if (repository.findByUsername("admin").isEmpty()) {

                Admin admin = new Admin(
                        "admin",
                        passwordEncoder.encode("admin123"),
                        "ADMIN"
                );

                repository.save(admin);

                System.out.println("Admin created successfully");
            }
        };
    }


}
