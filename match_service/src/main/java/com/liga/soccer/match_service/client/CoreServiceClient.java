package com.liga.soccer.match_service.client;

import com.liga.soccer.match_service.dto.MatchDTO;
import com.liga.soccer.match_service.dto.PlayerDTO;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
@Slf4j
public class CoreServiceClient {

    @Autowired
    //RestTemplate es una clase de spring que permite hacer peticiones http
    private RestTemplate restTemplate;

    @org.springframework.beans.factory.annotation.Value("${service.core.url}")
    private String CORE_SERVICE_URL;

    public MatchDTO getMatchDetails(Long matchId) {
        try {
            String url = CORE_SERVICE_URL + "/matches/" + matchId;
            return restTemplate.getForObject(url, MatchDTO.class);
        } catch (Exception e) {
            log.error("Error fetching match {}: {}", matchId, e.getMessage());
            return null;
        }
    }

    public PlayerDTO getPlayerDetails(Long playerId) {
        try {
            String url = CORE_SERVICE_URL + "/players/" + playerId;
            return restTemplate.getForObject(url, PlayerDTO.class);
        } catch (Exception e) {
            log.error("Error fetching player {}: {}", playerId, e.getMessage());
            return null;
        }
    }
}
