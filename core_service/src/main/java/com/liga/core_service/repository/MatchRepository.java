package com.liga.core_service.repository;

import com.liga.core_service.model.Match;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repositorio para la gestión de persistencia de Partidos.
 */
@Repository
public interface MatchRepository extends JpaRepository<Match, Long> {
    
    /** 
     * Busca partidos donde el equipo sea Local O Visitante.
     */
    @org.springframework.data.jpa.repository.Query("SELECT m FROM Match m JOIN FETCH m.homeTeam JOIN FETCH m.awayTeam WHERE m.homeTeam.id = :teamId OR m.awayTeam.id = :teamId")
    List<Match> findByTeamId(Long teamId);

    /**
     * Obtiene todos los partidos cargando los datos de los equipos.
     */
    @org.springframework.data.jpa.repository.Query("SELECT m FROM Match m JOIN FETCH m.homeTeam JOIN FETCH m.awayTeam")
    List<Match> findAllWithTeams();
}
