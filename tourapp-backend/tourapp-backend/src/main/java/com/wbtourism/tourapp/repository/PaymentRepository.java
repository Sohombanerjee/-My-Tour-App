package com.wbtourism.tourapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wbtourism.tourapp.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Integer> {
    List<Payment> findByUserId(int userId);
    List<Payment> findByBookingId(int bookingId);
}

