package com.liga.core_service.controller;

import com.liga.core_service.model.Team;
import com.liga.core_service.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador REST para gestionar las operaciones de los Equipos.
 * Expone endpoints bajo la ruta base /api/teams.
 */
@RestController
@RequestMapping("/api/teams")
public class TeamController {

    @Autowired
    private TeamService teamService;

    /** POST: Crea un nuevo equipo a partir del cuerpo JSON recibido */
    @PostMapping
    public Team createTeam(@RequestBody Team team) {
        return teamService.createTeam(team);
    }

    /** GET: Obtiene la colección completa de equipos */
    @GetMapping
    public List<Team> getAllTeams() {
        return teamService.getAllTeams();
    }

    /** GET: Obtiene un equipo específico por su ID numérico */
    @GetMapping("/{id}")
    public Team getTeamById(@PathVariable Long id) {
        return teamService.getTeamById(id)
                .orElseThrow(() -> new RuntimeException("Equipo no encontrado"));
    }

    /** PUT: Actualiza los datos de un equipo existente mediante su ID */
    @PutMapping("/{id}")
    public Team updateTeam(@PathVariable Long id, @RequestBody Team team) {
        return teamService.updateTeam(id, team);
    }

    /** DELETE: Elimina un equipo físicamente de la base de datos */
    @DeleteMapping("/{id}")
    public void deleteTeam(@PathVariable Long id) {
        teamService.deleteTeam(id);
    }
}
