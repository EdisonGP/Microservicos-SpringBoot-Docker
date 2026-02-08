package com.liga.soccer.financeservice.repository;

import com.liga.soccer.financeservice.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repositorio para la gestión de persistencia de Jugadores.
 */
@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    
    /** Busca todos los pagos asociados a un ID de equipo */
    List<Payment> findByEquipoId(Integer equipoId);
}
