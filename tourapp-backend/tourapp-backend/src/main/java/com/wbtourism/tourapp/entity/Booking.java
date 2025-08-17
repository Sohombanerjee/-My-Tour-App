package com.wbtourism.tourapp.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.*;
import lombok.*;
//
//@Entity
//@Table(name = "bookings")
//@Getter @Setter @NoArgsConstructor @AllArgsConstructor @ToString
//public class Booking {
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private int id;
//
//    @ManyToOne
//    @JoinColumn(name = "user_id", nullable = false)
//    private User user;
//
//    @ManyToOne
//    @JoinColumn(name = "tour_id", nullable = false)
//    private Tour tour;
//
//    @Column(nullable = false)
//    private String status; // Confirmed, Pending, Canceled
//
//	public Booking() {
//	}
//
//	public Booking(int id, User user, Tour tour, String status) {
//		super();
//		this.id = id;
//		this.user = user;
//		this.tour = tour;
//		this.status = status;
//	}
//
//	public int getId() {
//		return id;
//	}
//
//	public void setId(int id) {
//		this.id = id;
//	}
//
//	public User getUser() {
//		return user;
//	}
//
//	public void setUser(User user) {
//		this.user = user;
//	}
//
//	public Tour getTour() {
//		return tour;
//	}
//
//	public void setTour(Tour tour) {
//		this.tour = tour;
//	}
//
//	public String getStatus() {
//		return status;
//	}
//
//	public void setStatus(String status) {
//		this.status = status;
//	}
//
//	@Override
//	public String toString() {
//		return "Booking [id=" + id + ", user=" + user + ", tour=" + tour + ", status=" + status + "]";
//	}
//	
//	
//    
//    
//}
@Entity
@Table(name = "bookings")
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int tourId;
    private int userId;
    private String contactPhone;
    private LocalDate travelDate;
    private int numPersons;
    private double totalAmount;

    private String status; // PENDING, CONFIRMED, CANCELLED
    private String paymentStatus; // UNPAID, PAID
    private LocalDateTime bookingDate;
    private String contactName;
    
    public Booking() {
    	
    }
    
    public Booking(int id, int tourId, int userId, String contactName, String contactPhone, LocalDate travelDate,
			int numPersons, double totalAmount, String status, String paymentStatus, LocalDateTime bookingDate) {
		super();
		this.id = id;
		this.tourId = tourId;
		this.userId = userId;
		this.contactName = contactName;
		this.contactPhone = contactPhone;
		this.travelDate = travelDate;
		this.numPersons = numPersons;
		this.totalAmount = totalAmount;
		this.status = status;
		this.paymentStatus = paymentStatus;
		this.bookingDate = bookingDate;
	}
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public int getTourId() {
		return tourId;
	}
	public void setTourId(int tourId) {
		this.tourId = tourId;
	}
	public int getUserId() {
		return userId;
	}
	public void setUserId(int userId) {
		this.userId = userId;
	}
	public String getContactPhone() {
		return contactPhone;
	}
	public void setContactPhone(String contactPhone) {
		this.contactPhone = contactPhone;
	}
	public LocalDate getTravelDate() {
		return travelDate;
	}
	public void setTravelDate(LocalDate travelDate) {
		this.travelDate = travelDate;
	}
	public int getNumPersons() {
		return numPersons;
	}
	public void setNumPersons(int numPersons) {
		this.numPersons = numPersons;
	}
	public double getTotalAmount() {
		return totalAmount;
	}
	public void setTotalAmount(double totalAmount) {
		this.totalAmount = totalAmount;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public String getPaymentStatus() {
		return paymentStatus;
	}
	public void setPaymentStatus(String paymentStatus) {
		this.paymentStatus = paymentStatus;
	}
	public LocalDateTime getBookingDate() {
		return bookingDate;
	}
	public void setBookingDate(LocalDateTime bookingDate) {
		this.bookingDate = bookingDate;
	}
	public String getContactName() {
		return contactName;
	}
	public void setContactName(String contactName) {
		this.contactName = contactName;
	}
	@Override
	public String toString() {
		return "Booking [id=" + id + ", tourId=" + tourId + ", userId=" + userId + ", contactPhone=" + contactPhone
				+ ", travelDate=" + travelDate + ", numPersons=" + numPersons + ", totalAmount=" + totalAmount
				+ ", status=" + status + ", paymentStatus=" + paymentStatus + ", bookingDate=" + bookingDate
				+ ", contactName=" + contactName + "]";
	}
    
    
	
    
    
	
}
