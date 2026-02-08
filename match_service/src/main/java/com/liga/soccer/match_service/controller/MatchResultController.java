package com.liga.soccer.match_service.controller;

import com.liga.soccer.match_service.model.MatchResult;
import com.liga.soccer.match_service.service.MatchResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/results")
public class MatchResultController {

    @Autowired
    private MatchResultService matchResultService;

    @PostMapping
    public MatchResult createResult(@RequestBody MatchResult result) {
        return matchResultService.registerResult(result);
    }

    @GetMapping("/match/{matchId}")
    public ResponseEntity<MatchResult> getResultByMatchId(@PathVariable Long matchId) {
        return ResponseEntity.ok(matchResultService.getResultByMatchId(matchId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MatchResult> updateResult(@PathVariable Long id, @RequestBody MatchResult result) {
        return ResponseEntity.ok(matchResultService.updateResult(id, result));
    }
}
