package com.liga.soccer.match_service.client;

import com.liga.soccer.match_service.dto.FineRequestDTO;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
@Slf4j
public class FinanceServiceClient {

    @Autowired
    //RestTemplate es una clase de spring que permite hacer peticiones http
    private RestTemplate restTemplate;

    @org.springframework.beans.factory.annotation.Value("${service.finance.url}")
    private String FINANCE_SERVICE_URL;

//Crea una multa para un jugador
    public void createFine(FineRequestDTO fineRequest) {
        try {
            restTemplate.postForObject(FINANCE_SERVICE_URL, fineRequest, Object.class);
            log.info("Fine successfully registered for player {}", fineRequest.getPlayerId());
        } catch (Exception e) {
            log.error("Error creating fine for player {}: {}", fineRequest.getPlayerId(), e.getMessage());
        }
    }
}
