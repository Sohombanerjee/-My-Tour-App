package com.wbtourism.tourapp.services;

import java.util.List;

import com.wbtourism.tourapp.entity.Payment;

public interface IPaymentService {
    Payment makePayment(Payment payment);
    List<Payment> getPaymentsByUserId(int userId);
    List<Payment> getPaymentsByBookingId(int bookingId);
}

