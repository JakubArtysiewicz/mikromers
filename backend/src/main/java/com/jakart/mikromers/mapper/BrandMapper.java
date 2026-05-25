package com.jakart.mikromers.mapper;

import com.jakart.mikromers.dto.BrandDto;
import com.jakart.mikromers.model.Brand;

public class BrandMapper {
    public static BrandDto toDto(Brand brand){
        return new BrandDto(
                brand.getId(),
                brand.getName()
        );
    }
}
