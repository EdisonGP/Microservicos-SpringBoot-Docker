package com.liga.soccer.match_service.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "eventos_partido")
@Data
public class MatchEvent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "partido_id")
    private Long matchId;

    @Column(name = "jugador_id")
    private Long playerId;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_evento")
    private EventType eventType;

    @Column(name = "minuto")
    private Integer minute;

    public enum EventType {
        GOAL, YELLOW_CARD, RED_CARD
    }
}
