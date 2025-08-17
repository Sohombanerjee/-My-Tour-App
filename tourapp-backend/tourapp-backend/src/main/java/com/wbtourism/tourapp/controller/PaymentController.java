package com.wbtourism.tourapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.wbtourism.tourapp.entity.Payment;
import com.wbtourism.tourapp.services.IPaymentService;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin
public class PaymentController {

    @Autowired
    private IPaymentService paymentService;

    @PostMapping("/make")
    public Payment makePayment(@RequestBody Payment payment) {
        return paymentService.makePayment(payment);
    }

    @GetMapping("/user/{userId}")
    public List<Payment> getPaymentsByUser(@PathVariable int userId) {
        return paymentService.getPaymentsByUserId(userId);
    }

    @GetMapping("/booking/{bookingId}")
    public List<Payment> getPaymentsByBooking(@PathVariable int bookingId) {
        return paymentService.getPaymentsByBookingId(bookingId);
    }
}
