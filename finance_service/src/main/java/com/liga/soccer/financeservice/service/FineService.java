package com.liga.soccer.financeservice.service;

import com.liga.soccer.financeservice.model.Fine;
import com.liga.soccer.financeservice.repository.FineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Clase de servicio que encapsula la lógica de negocio para las Multas.
 */
@Service
public class FineService {

    /** Inyección de dependencia para interactuar con la base de datos */
    @Autowired
    private FineRepository fineRepository;

    /**
     * Registra una nueva multa.
     */
    public Fine createFine(Fine fine) {
        return fineRepository.save(fine);
    }

    /** Obtiene todas las multas registradas */
    public List<Fine> getAllFines() {
        return fineRepository.findAll();
    }

    /** Busca una multa individualmente por ID */
    public Optional<Fine> getFineById(Long id) {
        return fineRepository.findById(id);
    }

    /** Actualiza los datos de una multa existente */
    public Fine updateFine(Long id, Fine fineDetails) {
        Fine fine = fineRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Multa no encontrada"));
        
        fine.setJugadorId(fineDetails.getJugadorId());
        fine.setMonto(fineDetails.getMonto());
        fine.setMotivo(fineDetails.getMotivo());
        
        return fineRepository.save(fine);
    }

    /** Elimina una multa de la base de datos */
    public void deleteFine(Long id) {
        fineRepository.deleteById(id);
    }
}
