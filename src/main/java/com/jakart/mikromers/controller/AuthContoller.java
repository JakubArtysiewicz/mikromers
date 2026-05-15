package com.jakart.mikromers.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class AuthContoller {
    @GetMapping("/login")
    public String login(){
        return "login";
    }
}
