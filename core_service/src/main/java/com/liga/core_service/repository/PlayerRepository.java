package com.liga.core_service.repository;

import com.liga.core_service.model.Player;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repositorio para la gestión de persistencia de Jugadores.
 */
@Repository
public interface PlayerRepository extends JpaRepository<Player, Long> {
    
    /** Busca todos los jugadores asociados a un ID de equipo */
    List<Player> findByTeamId(Long teamId);

    /** Busca un jugador por equipo y número de camiseta */
    java.util.Optional<Player> findByTeamIdAndJerseyNumber(Long teamId, Integer jerseyNumber);
}
