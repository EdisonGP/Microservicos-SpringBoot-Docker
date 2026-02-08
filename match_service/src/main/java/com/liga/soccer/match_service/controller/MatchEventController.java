package com.liga.soccer.match_service.controller;

import com.liga.soccer.match_service.model.MatchEvent;
import com.liga.soccer.match_service.service.MatchEventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
public class MatchEventController {

    @Autowired
    private MatchEventService matchEventService;

    @PostMapping
    public MatchEvent registerEvent(@RequestBody MatchEvent event) {
        return matchEventService.registerEvent(event);
    }

    @DeleteMapping("/{eventId}")
    public void deleteEvent(@PathVariable Long eventId) {
        matchEventService.deleteEvent(eventId);
    }

    @GetMapping("/match/{matchId}")
    public List<MatchEvent> getEventsByMatch(@PathVariable Long matchId) {
        return matchEventService.getEventsByMatch(matchId);
    }

    @GetMapping("/player/{playerId}")
    public List<MatchEvent> getEventsByPlayer(@PathVariable Long playerId) {
        return matchEventService.getEventsByPlayer(playerId);
    }
}
