package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.LoginRequest;
import com.jakart.mikromers.dto.UserMeDto;
import com.jakart.mikromers.model.User;
import com.jakart.mikromers.service.JwtService;
import java.util.Map;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

  private final AuthenticationManager authenticationManager;

  private final JwtService jwtService;

  public AuthController(AuthenticationManager authenticationManager, JwtService jwtService) {
    this.authenticationManager = authenticationManager;
    this.jwtService = jwtService;
  }

    @GetMapping("/me")
    public UserMeDto me(
            Authentication authentication
    ) {
        User user = (User) authentication.getPrincipal();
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
