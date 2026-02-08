package com.liga.soccer.match_service.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FineRequestDTO {
    private Long playerId;
    private Double amount;
    private String reason;
}
