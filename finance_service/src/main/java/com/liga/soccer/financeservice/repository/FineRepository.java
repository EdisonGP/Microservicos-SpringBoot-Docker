package com.liga.soccer.financeservice.repository;

import com.liga.soccer.financeservice.model.Fine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Interface para acceder a los datos de la tabla 'equipos'.
 * JpaRepository provee métodos como save(), findAll(), findById(), etc.
 */
@Repository
public interface FineRepository extends JpaRepository<Fine, Long> {

}
