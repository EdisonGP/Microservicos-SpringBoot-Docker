package com.liga.core_service.service;

import com.liga.core_service.model.Match;
import com.liga.core_service.model.MatchStatus;
import com.liga.core_service.model.Team;
import com.liga.core_service.model.TeamStatus;
import com.liga.core_service.repository.MatchRepository;
import com.liga.core_service.repository.TeamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Servicio encargado de la orquestación de partidos y la generación del calendario.
 */
@Service
public class MatchService {

    @Autowired
    private MatchRepository matchRepository;

    @Autowired
    private TeamRepository teamRepository;

    /**
     * Genera automáticamente un calendario de 'ida y vuelta' (Round-Robin).
     * Cada equipo jugará contra todos los demás en dos ocasiones.
     * @return Lista de los partidos generados y guardados.
     */
    public List<Match> generateFixture() {
        // Obtenemos solo los equipos que están marcados como ACTIVOS
        List<Team> teams = teamRepository.findAll().stream()
                .filter(t -> t.getStatus() == TeamStatus.ACTIVE)
                .toList();

        // Validación mínima: se necesitan al menos 2 equipos
        if (teams.size() < 2) {
            throw new RuntimeException("No hay suficientes equipos activos para generar el fixture");
        }

        List<Match> generatedMatches = new ArrayList<>();
        // Fecha de inicio: mañana a las 10:00 AM
        LocalDateTime startDate = LocalDateTime.now().plusDays(1).withHour(10).withMinute(0);

        int matchCount = 0;
        // Algoritmo simple de doble bucle para confrontar a todos contra todos
        for (int i = 0; i < teams.size(); i++) {
            for (int j = 0; j < teams.size(); j++) {
                if (i == j) continue; // Un equipo no puede jugar contra sí mismo

                Match match = new Match();
                match.setHomeTeam(teams.get(i));
                match.setAwayTeam(teams.get(j));
                
                // Programamos un partido cada 2 días para no saturar el calendario
                match.setMatchDate(startDate.plusDays(matchCount * 2L)); 
                match.setStatus(MatchStatus.SCHEDULED);
                
                generatedMatches.add(match);
                matchCount++;
            }
        }

        // Persistimos todos los encuentros generados en la DB
        return matchRepository.saveAll(generatedMatches);
    }

    /** Retorna todos los partidos de la base de datos con información de equipos */
    public List<Match> getAllMatches() {
        return matchRepository.findAllWithTeams();
    }

    /** Filtra los partidos donde participa un equipo específico */
    public List<Match> getMatchesByTeam(Long teamId) {
        return matchRepository.findByTeamId(teamId);
    }

    /** Cambia el estado de un partido (usado por el endpoint PATCH) */
    public Match updateMatchStatus(Long id, MatchStatus status) {
        Match match = matchRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Partido no encontrado"));
        match.setStatus(status);
        return matchRepository.save(match);
    }

    /** Obtiene un partido por su ID */
    public Match getMatchById(Long id) {
        return matchRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Partido no encontrado"));
    }
}
