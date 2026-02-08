package com.liga.soccer.financeservice.controller;
import com.liga.soccer.financeservice.model.Fine;
import com.liga.soccer.financeservice.service.FineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador REST para gestionar las operaciones de las Multas.
 * Expone endpoints bajo la ruta base /api/fines.
 */
@RestController
@RequestMapping("/api/fines")
public class FineController {

    @Autowired
    private FineService fineService;

    /** POST: Crea una nueva multa a partir del cuerpo JSON recibido */
    @PostMapping
    public Fine createFine(@RequestBody Fine fine) {
        return fineService.createFine(fine);
    }

    /** GET: Obtiene la colección completa de multas */
    @GetMapping
    public List<Fine> getAllFines() {
        return fineService.getAllFines();
    }

    /** GET: Obtiene una multa específica por su ID numérico */
    @GetMapping("/{id}")
    public Fine getFineById(@PathVariable Long id) {
        return fineService.getFineById(id)
                .orElseThrow(() -> new RuntimeException("Multa no encontrada"));
    }

    /** PUT: Actualiza los datos de una multa existente mediante su ID */
    @PutMapping("/{id}")
    public Fine updateFine(@PathVariable Long id, @RequestBody Fine fine) {
        return fineService.updateFine(id, fine);
    }

    /** DELETE: Elimina una multa físicamente de la base de datos */
    @DeleteMapping("/{id}")
    public void deleteFine(@PathVariable Long id) {
        fineService.deleteFine(id);
    }
}
