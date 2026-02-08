package com.liga.soccer.financeservice.controller;

import com.liga.soccer.financeservice.model.Payment;
import com.liga.soccer.financeservice.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador REST para la gestión de Pagos.
 */
@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    /** 
     * POST: Crea un pago.
     */
    @PostMapping
    public Payment createPayment(@RequestBody Payment payment) {
        return paymentService.createPayment(payment);
    }

    /** GET: Lista todos los pagos */
    @GetMapping
    public List<Payment> getPayments() {
        return paymentService.getAllPayments();
    }

    /** GET: Obtiene un pago por su ID */
    @GetMapping("/{Id}")
    public Payment getPaymentsById(@PathVariable Long Id) {
        return paymentService.getPaymentById(Id)
                .orElseThrow(() -> new RuntimeException("Pago no encontrado"));
    }

     /** PUT: Actualiza los datos de un pago existente mediante su ID */
    @PutMapping("/{id}")
    public Payment updatePayment(@PathVariable Long id, @RequestBody Payment Payment) {
        return paymentService.updatePayment(id, Payment);
    }

    /** DELETE: Elimina un pago físicamente de la base de datos */
    @DeleteMapping("/{id}")
    public void deletePayment(@PathVariable Long id) {
        paymentService.deletePayment(id);
    }
}
