package com.jakart.mikromers.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import java.io.IOException;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class ItemService {
  private final Cloudinary cloudinary;

  public String upload(MultipartFile file) {
    try {
      Map result =
          cloudinary.uploader().upload(file.getBytes(), ObjectUtils.asMap("folder", "items"));

      return result.get("secure_url").toString();
    } catch (IOException e) {
      throw new RuntimeException("Image upload failed");
    }
  }
}
