package com.liga.soccer.match_service.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
@com.fasterxml.jackson.annotation.JsonIgnoreProperties(ignoreUnknown = true)
public class MatchDTO {
    private Long id;
    private TeamDTO homeTeam;
    private TeamDTO awayTeam;
    private LocalDateTime matchDate;
    private String status;
}
