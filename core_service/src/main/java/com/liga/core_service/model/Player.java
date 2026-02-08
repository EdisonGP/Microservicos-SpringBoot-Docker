package com.liga.core_service.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 * Entidad que representa a un Jugador.
 * Mapea a la tabla 'jugadores' y pertenece obligatoriamente a un Equipo.
 */
@Entity
@Table(name = "jugadores")
public class Player {

    /** ID único del jugador */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Nombre completo del jugador */
    @NotBlank
    @Column(name = "nombre")
    private String name;

    /** Número de camiseta */
    @Column(name = "num_camiseta", nullable = false)
    private Integer jerseyNumber;

    /** 
     * Relación Muchos-a-Uno con la entidad Team.
     * JoinColumn especifica la clave foránea 'equipo_id'.
     * @JsonIgnore evita ciclos infinitos al serializar a JSON.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "equipo_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnoreProperties({"players"})
    private Team team;

    // Métodos de acceso
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Integer getJerseyNumber() { return jerseyNumber; }
    public void setJerseyNumber(Integer jerseyNumber) { this.jerseyNumber = jerseyNumber; }

    public Team getTeam() { return team; }
    public void setTeam(Team team) { this.team = team; }
}
