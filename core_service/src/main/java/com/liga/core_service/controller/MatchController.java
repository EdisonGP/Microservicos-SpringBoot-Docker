package com.liga.core_service.controller;

import com.liga.core_service.model.Match;
import com.liga.core_service.model.MatchStatus;
import com.liga.core_service.service.MatchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador REST para la gestión del calendario del torneo (Partidos).
 */
@RestController
@RequestMapping("/api/matches")
public class MatchController {

    @Autowired
    private MatchService matchService;

    /** 
     * Enpoint para disparar la generación automática del fixture.
     * Confronta a todos los equipos activos en partidos de ida y vuelta.
     */
    @PostMapping("/generate-fixture")
    public List<Match> generateFixture() {
        return matchService.generateFixture();
    }

    /** Lista todos los partidos generados */
    @GetMapping
    public List<Match> getAllMatches() {
        return matchService.getAllMatches();
    }

    /** Obtiene los partidos asociados a un equipo (Local o Visitante) */
    @GetMapping("/team/{teamId}")
    public List<Match> getMatchesByTeam(@PathVariable Long teamId) {
        return matchService.getMatchesByTeam(teamId);
    }

    /** 
     * Actualiza el estado de un partido.
     * Ejemplo: PATCH /api/matches/1/status?status=PLAYED
     */
    @PatchMapping("/{id}/status")
    public Match updateMatchStatus(@PathVariable Long id, @RequestParam MatchStatus status) {
        return matchService.updateMatchStatus(id, status);
    }

    /** GET: Obtiene detalles de un partido individual */
    @GetMapping("/{id}")
    public Match getMatchById(@PathVariable Long id) {
        return matchService.getMatchById(id);
    }
}
