package com.liga.core_service.service;

import com.liga.core_service.model.Player;
import com.liga.core_service.model.Team;
import com.liga.core_service.repository.PlayerRepository;
import com.liga.core_service.repository.TeamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlayerService {

    @Autowired
    private PlayerRepository playerRepository;

    @Autowired
    private TeamRepository teamRepository;

    public Player createPlayer(Long teamId, Player player) {
        Team team = teamRepository.findById(teamId)
                .orElseThrow(() -> new RuntimeException("Team not found"));
        player.setTeam(team);
        return playerRepository.save(player);
    }

    public List<Player> getPlayersByTeam(Long teamId) {
        return playerRepository.findByTeamId(teamId);
    }

    public List<Player> getAllPlayers() {
        return playerRepository.findAll();
    }

    public Player getPlayerById(Long id) {
        return playerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Player not found"));
    }

    public Player getPlayerByTeamAndJerseyNumber(Long teamId, Integer jerseyNumber) {
        return playerRepository.findByTeamIdAndJerseyNumber(teamId, jerseyNumber)
                .orElseThrow(() -> new RuntimeException("Player not found with jersey number " + jerseyNumber));
    }

    public Player updatePlayer(Player player) {
        return playerRepository.save(player);
    }

    public void deletePlayer(Long id) {
        playerRepository.deleteById(id);
    }
}
