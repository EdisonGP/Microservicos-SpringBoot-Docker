package com.liga.soccer.match_service.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "arbitros")
@Data
public class Referee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre", nullable = false, length = 100)
    private String name;

    private String licenseNumber;

    private Boolean active = true;
}
