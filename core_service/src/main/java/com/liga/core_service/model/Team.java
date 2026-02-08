package com.liga.core_service.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.util.ArrayList;
import java.util.List;

/**
 * Entidad que representa un Equipo de fútbol en el sistema.
 * Mapea directamente a la tabla 'equipos' en PostgreSQL.
 */
@Entity
@Table(name = "equipos")
public class Team {

    /** Identificador único autogenerado por la base de datos */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Nombre del equipo, debe ser obligatorio y único */
    @NotBlank
    @Column(name = "nombre", unique = true)
    private String name;

    /** Ciudad a la que pertenece el equipo */
    @Column(name = "ciudad")
    private String city;

    /** Estado actual del equipo (ACTIVE / INACTIVE) */
    @Enumerated(EnumType.STRING)
    private TeamStatus status = TeamStatus.ACTIVE;

    /** 
     * Relación Uno-a-Muchos con Jugadores.
     * mappedBy indica que el dueño de la relación es el campo 'team' en la clase Player.
     */
    @OneToMany(mappedBy = "team", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Player> players = new ArrayList<>();

    // Getters y Setters necesarios para que JPA y Jackson puedan trabajar
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public TeamStatus getStatus() { return status; }
    public void setStatus(TeamStatus status) { this.status = status; }

    public List<Player> getPlayers() { return players; }
    public void setPlayers(List<Player> players) { this.players = players; }
}
