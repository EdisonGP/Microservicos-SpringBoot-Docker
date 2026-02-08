package com.liga.soccer.financeservice.service;

import com.liga.soccer.financeservice.model.Fine;
import com.liga.soccer.financeservice.model.Payment;
import com.liga.soccer.financeservice.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Clase de servicio que encapsula la lógica de negocio para los Pagos.
 */
@Service
public class PaymentService {

    /** Inyección de dependencia para interactuar con la base de datos */
    @Autowired
    private PaymentRepository paymentRepository;

    /**
     * Registra un nuevo pago.
     */
    public Payment createPayment(Payment Payment) {
        return paymentRepository.save(Payment);
    }

    /** Obtiene todos los pagos registrados */
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    /** Busca un pago individualmente por ID */
    public Optional<Payment> getPaymentById(Long id) {
        return paymentRepository.findById(id);
    }

    /** Actualiza los datos de un pago existente */
    public Payment updatePayment(Long id, Payment paymentDetails) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pago no encontrado"));

        payment.setEquipoId(paymentDetails.getEquipoId());
        payment.setMonto(paymentDetails.getMonto());
        payment.setConcepto(paymentDetails.getConcepto());

        return paymentRepository.save(payment);
    }

    /** Elimina un pago de la base de datos */
    public void deletePayment(Long id) {
        paymentRepository.deleteById(id);
    }
}
