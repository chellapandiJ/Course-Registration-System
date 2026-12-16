
package com.example.Course.Registration.System.Controller;

import com.example.Course.Registration.System.model.Admin;
import com.example.Course.Registration.System.repository.AdminRepository;
import com.example.Course.Registration.System.security.JwtService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(
            @RequestBody Map<String, String> request) {

        String username = request.get("username");
        String password = request.get("password");

        // Check empty username and password
        if (username == null || username.isBlank()
                || password == null || password.isBlank()) {

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                            "message", "Invalid username or password"
                    ));
        }

        // Find admin by username
        Admin admin = adminRepository.findByUsername(username)
                .orElse(null);

        // Check username
        if (admin == null) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                            "message", "Invalid username or password"
                    ));
        }

        // Check password
        if (!passwordEncoder.matches(password, admin.getPassword())) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                            "message", "Invalid username or password"
                    ));
        }

        // Generate JWT token
        String token = jwtService.generateToken(admin.getUsername());

        return ResponseEntity.ok(
                Map.of("token", token)
        );
    }
}
