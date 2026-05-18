package com.jakart.mikromers;

import org.springframework.boot.SpringApplication;

public class TestMikromersApplication {

  public static void main(String[] args) {
    SpringApplication.from(MikromersApplication::main)
        .with(TestcontainersConfiguration.class)
        .run(args);
  }
}
