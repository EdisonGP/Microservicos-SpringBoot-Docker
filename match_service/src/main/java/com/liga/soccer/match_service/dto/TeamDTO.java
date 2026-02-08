package com.liga.soccer.match_service.dto;

import lombok.Data;

@Data
@com.fasterxml.jackson.annotation.JsonIgnoreProperties(ignoreUnknown = true)
public class TeamDTO {
    private Long id;
    private String name;
}
