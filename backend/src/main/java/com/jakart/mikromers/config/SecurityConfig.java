package com.jakart.mikromers.config;

import com.jakart.mikromers.service.CustomUserDetailsService;
import com.jakart.mikromers.service.JwtAuthFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

  private final CustomUserDetailsService customUserDetailsService;

  private final JwtAuthFilter jwtAuthFilter;

  public SecurityConfig(
      CustomUserDetailsService customUserDetailsService, JwtAuthFilter jwtAuthFilter) {
    this.customUserDetailsService = customUserDetailsService;
    this.jwtAuthFilter = jwtAuthFilter;
  }

  @Bean
  public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
  }

  @Bean
  public AuthenticationManager authenticationManager(AuthenticationConfiguration config)
      throws Exception {

    return config.getAuthenticationManager();
  }

  @Bean
  public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

      http.csrf(csrf -> csrf.disable())
              .userDetailsService(customUserDetailsService)

              .authorizeHttpRequests(auth -> auth
                      .requestMatchers("/api/users/**").permitAll()
                      .requestMatchers("/api/auth/login").permitAll()
                      .requestMatchers("/api/items/**").permitAll()
                      .requestMatchers("/api/items").permitAll()
                      .requestMatchers("/api/category/").permitAll()
                      .requestMatchers("/api/category/**").permitAll()
                      .anyRequest().authenticated()
              )
              
              .sessionManagement(session ->
                      session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
              )
              .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

//    http.csrf(csrf -> csrf.disable())
//        .userDetailsService(customUserDetailsService)
//                .authorizeHttpRequests(
//                    auth ->
//         auth.requestMatchers("/api/auth/**").permitAll().anyRequest().authenticated())
//        .sessionManagement(
//            session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
//        .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
;
        //                ENABLED SPRING SECURITY

//        .authorizeHttpRequests(auth -> auth.anyRequest().permitAll());

    return http.build();
  }
}
