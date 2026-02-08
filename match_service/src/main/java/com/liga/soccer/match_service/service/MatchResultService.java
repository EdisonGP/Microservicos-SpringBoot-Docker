package com.liga.soccer.match_service.service;

import com.liga.soccer.match_service.model.MatchResult;
import com.liga.soccer.match_service.repository.MatchResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class MatchResultService {

    @Autowired
    private MatchResultRepository matchResultRepository;

    @Autowired
    private com.liga.soccer.match_service.client.CoreServiceClient coreServiceClient;

    public MatchResult registerResult(MatchResult result) {
        // Rule: A match can have only one result
        Optional<MatchResult> existingResult = matchResultRepository.findByMatchId(result.getMatchId());
        if (existingResult.isPresent()) {
            throw new RuntimeException("A result already exists for match ID: " + result.getMatchId());
        }

        // Validate match existence in Core-Service
        if (coreServiceClient.getMatchDetails(result.getMatchId()) == null) {
            throw new RuntimeException("Cannot register result: Match ID " + result.getMatchId() + " does not exist in Core-Service");
        }

        if (result.getHomeGoals() < 0 || result.getAwayGoals() < 0) {
            throw new RuntimeException("Goals cannot be negative");
        }

        return matchResultRepository.save(result);
    }

    public MatchResult getResultByMatchId(Long matchId) {
        return matchResultRepository.findByMatchId(matchId)
                .orElseThrow(() -> new RuntimeException("Result not found for match ID: " + matchId));
    }

    public MatchResult updateResult(Long id, MatchResult resultDetails) {
        MatchResult result = matchResultRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Result not found with id: " + id));
        
        result.setHomeGoals(resultDetails.getHomeGoals());
        result.setAwayGoals(resultDetails.getAwayGoals());
        result.setStatus(resultDetails.getStatus());
        
        return matchResultRepository.save(result);
    }
}
