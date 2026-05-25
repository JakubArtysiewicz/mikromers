package com.jakart.mikromers.controller;

import com.jakart.mikromers.dto.BrandDto;
import com.jakart.mikromers.service.BrandService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/brand")
@AllArgsConstructor
public class BrandController {
    private final BrandService brandService;

    @GetMapping("brand-menu")
    public List<BrandDto> getbrands() {
        return brandService.getBrands();
    }
}