package com.liga.core_service.repository;

import com.liga.core_service.model.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Interface para acceder a los datos de la tabla 'equipos'.
 * JpaRepository provee métodos como save(), findAll(), findById(), etc.
 */
@Repository
public interface TeamRepository extends JpaRepository<Team, Long> {
    
    /** 
     * Método de búsqueda personalizado por nombre de equipo.
     * Spring Data JPA genera la consulta SQL automáticamente.
     */
    Optional<Team> findByName(String name);
}
