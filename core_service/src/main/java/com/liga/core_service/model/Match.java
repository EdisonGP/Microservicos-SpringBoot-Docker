package com.liga.core_service.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Entidad que representa un Partido programado en el fixture.
 * Mapea a la tabla 'partidos'.
 */
@Entity
@Table(name = "partidos")
public class Match {

    /** ID único del partido */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Referencia al equipo local */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "equipo_local", nullable = false)
    private Team homeTeam;

    /** Referencia al equipo visitante */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "equipo_visitante", nullable = false)
    private Team awayTeam;

    /** Fecha y hora programada para el encuentro */
    @Column(name = "fecha")
    private LocalDateTime matchDate;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_arbitro")
    private Referee referee;

    /** Estado del partido (SCHEDULED, PLAYED, SUSPENDED) */
    @Enumerated(EnumType.STRING)
    private MatchStatus status = MatchStatus.SCHEDULED;

    // Métodos de acceso
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Team getHomeTeam() { return homeTeam; }
    public void setHomeTeam(Team homeTeam) { this.homeTeam = homeTeam; }

    public Team getAwayTeam() { return awayTeam; }
    public void setAwayTeam(Team awayTeam) { this.awayTeam = awayTeam; }

    public LocalDateTime getMatchDate() { return matchDate; }
    public void setMatchDate(LocalDateTime matchDate) { this.matchDate = matchDate; }

    public MatchStatus getStatus() { return status; }
    public void setStatus(MatchStatus status) { this.status = status; }

    public Referee getReferee() { return referee; }
    public void setReferee(Referee referee) { this.referee = referee; }
}
