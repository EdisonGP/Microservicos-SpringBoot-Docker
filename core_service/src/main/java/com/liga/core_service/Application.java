package com.liga.core_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Clase principal de entrada para el microservicio liga.core.service.
 * 
 * @SpringBootApplication activa tres características principales:
 * 1. @EnableAutoConfiguration: Configura Spring automáticamente basándose en las dependencias (ej. PostgreSQL).
 * 2. @ComponentScan: Escanea este paquete y sus subpaquetes buscando controladores, servicios y repositorios.
 * 3. @Configuration: Permite registrar beans adicionales.
 */
@SpringBootApplication
public class Application {

    /**
     * Método main que arranca el servidor web embebido y el ecosistema de Spring.
     */
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }

}
