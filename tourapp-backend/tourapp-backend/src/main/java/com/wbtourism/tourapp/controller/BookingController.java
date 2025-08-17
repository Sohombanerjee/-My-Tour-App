package com.wbtourism.tourapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.wbtourism.tourapp.entity.Booking;
import com.wbtourism.tourapp.services.IBookingService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin
public class BookingController {

    @Autowired
    private  IBookingService bookingService;

    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingService.findAll();
    }

    @GetMapping("/{id}")
    public Booking getBookingById(@PathVariable int id) {
        return bookingService.findById(id);
    }

    @PostMapping("/create")
    public ResponseEntity<Booking> createBooking(@RequestBody Booking booking) {
        return new ResponseEntity<>(bookingService.save(booking), HttpStatus.CREATED);
    }

    @PutMapping("/edit/{id}")
    public Booking updateBooking(@PathVariable int id, @RequestBody Booking booking) {
        booking.setId(id);
        return bookingService.update(booking);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteBooking(@PathVariable int id) {
        return bookingService.deleteById(id);
    }
    
    @PutMapping("/{id}/payment-status")
    public ResponseEntity<Booking> updatePaymentStatus(@PathVariable int id, @RequestBody Map<String, String> status) {
        return ResponseEntity.ok(bookingService.updatePaymentStatus(id, status.get("paymentStatus")));
    }
    
    @GetMapping("/user/{userId}")
    public List<Booking> getBookingsByUserId(@PathVariable int userId) {
        return bookingService.getBookingByUserId(userId);
    }

    
    
}
