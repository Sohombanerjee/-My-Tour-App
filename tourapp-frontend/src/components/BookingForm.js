
import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function BookingForm({ selectedTour, onBookingSuccess }) {
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [numPersons, setNumPersons] = useState(1);
  const [totalAmount, setTotalAmount] = useState(0);

  const userId = parseInt(localStorage.getItem("userId"));

  // Calculate total price when tour or numPersons changes
  useEffect(() => {
    if (selectedTour && selectedTour.price) {
      setTotalAmount(selectedTour.price * parseInt(numPersons));
    }
  }, [selectedTour, numPersons]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookingData = {
      tourId: parseInt(selectedTour.id),
      userId: userId,
      contactName,
      contactPhone,
      travelDate,
      numPersons:parseInt(numPersons),
      totalAmount,
      bookingDate: new Date(),
      status: "PENDING",
      paymentStatus: "UNPAID",
    };

    console.log("Booking Payload:", bookingData); // debug


    try {
      await axios.post("http://localhost:8185/api/bookings/create", bookingData);
      toast.success("Booking request submitted!");
      onBookingSuccess && onBookingSuccess();
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("Failed to submit booking.");
    }
  };

  return (
    <div className="booking-form">
      <h4>Book Tour: {selectedTour.location}</h4>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={contactName}
          onChange={(e) => setContactName(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={contactPhone}
          onChange={(e) => setContactPhone(e.target.value)}
          required
        />
        <input
          type="date"
          placeholder="Travel Date"
          value={travelDate}
          onChange={(e) => setTravelDate(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="No. of Persons"
          min="1"
          value={numPersons}
          onChange={(e) => setNumPersons(Number(e.target.value))}
          required
        />
        <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
        <button type="submit" className="btn btn-primary">Confirm Booking</button>
      </form>
    </div>
  );
}

export default BookingForm;
