package com.liga.soccer.match_service.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "resultados")
@Data
public class MatchResult {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "partido_id", unique = true)
    private Long matchId;

    @Column(name = "goles_local")
    private Integer homeGoals;

    @Column(name = "goles_visitante")
    private Integer awayGoals;

    @Enumerated(EnumType.STRING)
    @Column(nullable = true)
    private MatchStatus status = MatchStatus.FINAL;

    public enum MatchStatus {
        FINAL, CANCELLED
    }
}
