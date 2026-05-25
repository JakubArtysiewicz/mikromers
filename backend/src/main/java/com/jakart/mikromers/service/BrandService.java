package com.jakart.mikromers.service;

import com.jakart.mikromers.dto.BrandDto;
import com.jakart.mikromers.mapper.BrandMapper;
import com.jakart.mikromers.model.Brand;
import com.jakart.mikromers.repository.BrandRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class BrandService {
    private final BrandRepository brandRepository;
    public List<BrandDto> getBrands(){
        List<Brand> brands = brandRepository.findAll();
        return brands.stream().map(BrandMapper::toDto).toList();
    }
}
