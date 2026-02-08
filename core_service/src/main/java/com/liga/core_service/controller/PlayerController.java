package com.liga.core_service.controller;

import com.liga.core_service.model.Player;
import com.liga.core_service.service.PlayerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador REST para la gestión de Jugadores.
 * Permite manejar jugadores asociados a equipos específicos.
 */
@RestController
@RequestMapping("/api")
public class PlayerController {

    @Autowired
    private PlayerService playerService;

    /** 
     * POST: Crea un jugador y lo vincula a un equipo.
     * Endpoint anidado: /api/teams/{teamId}/players
     */
    @PostMapping("/teams/{teamId}/players")
    public Player createPlayer(@PathVariable Long teamId, @RequestBody Player player) {
        return playerService.createPlayer(teamId, player);
    }

    /** GET: Lista todos los jugadores de un equipo específico */
    @GetMapping("/teams/{teamId}/players")
    public List<Player> getPlayersByTeam(@PathVariable Long teamId) {
        return playerService.getPlayersByTeam(teamId);
    }

    /** GET: Lista todos los jugadores del sistema */
    @GetMapping("/players")
    public List<Player> getAllPlayers() {
        return playerService.getAllPlayers();
    }

    /** GET: Obtiene un jugador por equipo y número de camiseta */
    @GetMapping("/teams/{teamId}/players/number/{jerseyNumber}")
    public Player getPlayerByTeamAndNumber(@PathVariable Long teamId, @PathVariable Integer jerseyNumber) {
        return playerService.getPlayerByTeamAndJerseyNumber(teamId, jerseyNumber);
    }

    /** GET: Obtiene un jugador por su ID */
    @GetMapping("/players/{id}")
    public Player getPlayerById(@PathVariable Long id) {
        return playerService.getPlayerById(id);
    }

    /** PUT: Actualiza un jugador existente */
    @PutMapping("/players/{id}")
    public Player updatePlayer(@PathVariable Long id, @RequestBody Player playerDetails) {
        Player player = playerService.getPlayerById(id);
        player.setName(playerDetails.getName());
        player.setJerseyNumber(playerDetails.getJerseyNumber());
        return playerService.updatePlayer(player);
    }

    /** DELETE: Elimina un jugador */
    @DeleteMapping("/players/{id}")
    public void deletePlayer(@PathVariable Long id) {
        playerService.deletePlayer(id);
    }
}
