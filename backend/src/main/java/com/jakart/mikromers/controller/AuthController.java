package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.LoginRequest;
import com.jakart.mikromers.dto.UserMeDto;
import com.jakart.mikromers.model.User;
import com.jakart.mikromers.repository.AccountRepository;
import com.jakart.mikromers.repository.UserRepository;
import com.jakart.mikromers.service.JwtService;
import java.util.Map;

import lombok.AllArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@AllArgsConstructor

public class AuthController {

  private final AuthenticationManager authenticationManager;
  private final UserRepository userRepository;
  private final JwtService jwtService;


    @GetMapping("/me")
    public UserMeDto me(
            Authentication authentication
    ) {

        UserDetails userDetails =
                (UserDetails)
                        authentication.getPrincipal();

        String username =
                userDetails.getUsername();

        User user =
                userRepository
                        .findByAccountUsername(username)
                        .orElseThrow();

        return new UserMeDto(
                user.getId(),
                user.getAccount().getUsername(),
                user.getAvatarUrl()
        );
    }

  @PostMapping("/login")
  public Map<String, String> login(@RequestBody LoginRequest request) {

    authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(request.username(), request.password()));

    String token = jwtService.generateToken(request.username());

    return Map.of("token", token);
  }
}
