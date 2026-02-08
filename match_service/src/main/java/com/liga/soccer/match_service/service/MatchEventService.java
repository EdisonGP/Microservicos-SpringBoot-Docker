package com.liga.soccer.match_service.service;

import com.liga.soccer.match_service.model.MatchEvent;
import com.liga.soccer.match_service.repository.MatchEventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MatchEventService {

    @Autowired
    private MatchEventRepository matchEventRepository;

    @Autowired
    private com.liga.soccer.match_service.client.CoreServiceClient coreServiceClient;

    @Autowired
    private com.liga.soccer.match_service.client.FinanceServiceClient financeServiceClient;

    public MatchEvent registerEvent(MatchEvent event) {
        // Rule: Event minute must be between 1 and 120
        if (event.getMinute() == null || event.getMinute() < 1 || event.getMinute() > 120) {
            throw new RuntimeException("Event minute must be between 1 and 120");
        }

        // Rule: A red card must be linked to a player
        if (event.getEventType() == MatchEvent.EventType.RED_CARD && event.getPlayerId() == null) {
            throw new RuntimeException("A red card must be linked to a player");
        }

        // Fetch match details to know which teams are playing
        com.liga.soccer.match_service.dto.MatchDTO match = coreServiceClient.getMatchDetails(event.getMatchId());
        if (match == null) {
            throw new RuntimeException("Cannot register event: Match ID " + event.getMatchId() + " does not exist");
        }

        // If a player is assigned, validate existence and team membership
        if (event.getPlayerId() != null) {
            com.liga.soccer.match_service.dto.PlayerDTO player = coreServiceClient.getPlayerDetails(event.getPlayerId());
            if (player == null) {
                throw new RuntimeException("Cannot register event: Player ID " + event.getPlayerId() + " does not exist");
            }

            // SECURITY RULE: Player must belong to one of the teams in the match
            Long homeId = match.getHomeTeam().getId();
            Long awayId = match.getAwayTeam().getId();
            Long playerTeamId = player.getTeam().getId();

            if (!playerTeamId.equals(homeId) && !playerTeamId.equals(awayId)) {
                throw new RuntimeException("Cannot register event: Player '" + player.getName() + 
                    "' does not belong to any team in this match (Home: " + homeId + ", Away: " + awayId + ")");
            }
        }

        MatchEvent savedEvent = matchEventRepository.save(event);

        // Notify Finance-Service about a red card
        if (savedEvent.getEventType() == MatchEvent.EventType.RED_CARD) {
            com.liga.soccer.match_service.dto.FineRequestDTO fineRequest = new com.liga.soccer.match_service.dto.FineRequestDTO(
                    savedEvent.getPlayerId(),
                    20.0,
                    "Red card in match " + savedEvent.getMatchId()
            );
            financeServiceClient.createFine(fineRequest);
        }

        return savedEvent;
    }

    public void deleteEvent(Long eventId) {
        matchEventRepository.deleteById(eventId);
    }

    public List<MatchEvent> getEventsByMatch(Long matchId) {
        return matchEventRepository.findByMatchId(matchId);
    }

    public List<MatchEvent> getEventsByPlayer(Long playerId) {
        return matchEventRepository.findByPlayerId(playerId);
    }
}
