package com.wbtourism.tourapp.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.wbtourism.tourapp.entity.Booking;
import com.wbtourism.tourapp.entity.Payment;
import com.wbtourism.tourapp.repository.BookingRepository;
import com.wbtourism.tourapp.repository.PaymentRepository;

import java.util.List;

@Service
public class PaymentService implements IPaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Override
    public Payment makePayment(Payment payment) {
        // Save the payment
        Payment savedPayment = paymentRepository.save(payment);

        // Fetch the related booking
        Booking booking = bookingRepository.findById(payment.getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + payment.getBookingId()));

        // Update booking status
        booking.setPaymentStatus("PAID");
        booking.setStatus("CONFIRMED");
        bookingRepository.save(booking);

        return savedPayment;
    }

    @Override
    public List<Payment>getPaymentsByUserId(int userId) {
        return paymentRepository.findByUserId(userId);
    }

    @Override
    public List<Payment> getPaymentsByBookingId(int bookingId) {
        return paymentRepository.findByBookingId(bookingId);
    }
}
