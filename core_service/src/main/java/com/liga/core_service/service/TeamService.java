package com.liga.core_service.service;

import com.liga.core_service.model.Team;
import com.liga.core_service.repository.TeamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Clase de servicio que encapsula la lógica de negocio para los Equipos.
 */
@Service
public class TeamService {

    /** Inyección de dependencia para interactuar con la base de datos */
    @Autowired
    private TeamRepository teamRepository;

    /**
     * Registra un nuevo equipo validando que el nombre no esté duplicado.
     */
    public Team createTeam(Team team) {
        if (teamRepository.findByName(team.getName()).isPresent()) {
            throw new RuntimeException("El nombre del equipo ya existe");
        }
        return teamRepository.save(team);
    }

    /** Obtiene todos los equipos registrados */
    public List<Team> getAllTeams() {
        return teamRepository.findAll();
    }

    /** Busca un equipo individualmente por ID */
    public Optional<Team> getTeamById(Long id) {
        return teamRepository.findById(id);
    }

    /** Actualiza los datos de un equipo existente */
    public Team updateTeam(Long id, Team teamDetails) {
        Team team = teamRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Equipo no encontrado"));
        
        team.setName(teamDetails.getName());
        team.setCity(teamDetails.getCity());
        team.setStatus(teamDetails.getStatus());
        
        return teamRepository.save(team);
    }

    /** Elimina un equipo de la base de datos */
    public void deleteTeam(Long id) {
        teamRepository.deleteById(id);
    }
}
