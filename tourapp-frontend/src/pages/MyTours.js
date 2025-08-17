


import axios from "axios";
import { useEffect, useState } from "react";
import BookingForm from "../components/BookingForm";

function MyTours() {
  const [myTours, setMyTours] = useState([]);
  const [selectedTour, setSelectedTour] = useState(null);
  const [bookedTours, setBookedTours] = useState([]);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const savedTours = JSON.parse(localStorage.getItem("myTours")) || [];
    setMyTours(savedTours);
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`http://localhost:8185/api/bookings/user/${userId}`);
      setBookedTours(res.data);
    } catch (err) {
      console.error("Error fetching bookings", err);
    }
  };

  const removeTour = (id) => {
    const updatedTours = myTours.filter((tour) => tour.id !== id);
    setMyTours(updatedTours);
    localStorage.setItem("myTours", JSON.stringify(updatedTours));
  };

  const handleBookingSuccess = () => {
    alert("Tour booked successfully!");
    setSelectedTour(null);
    fetchBookings(); // refresh bookings list
  };
const handlePayment = async (bookingId, amount) => {
  const userId = localStorage.getItem("userId");

  const options = {
    key: "", // from Razorpay dashboard
    amount: amount * 100, // Razorpay works in paise
    currency: "INR",
    name: "WB Tourism",
    description: "Tour Booking Payment",
    handler: async function (response) {
      // Save payment info to backend
      const paymentData = {
        bookingId,
        userId: parseInt(userId),
        amount,
        paymentStatus: "SUCCESS",
        paymentMethod: "Razorpay",
        razorpayPaymentId: response.razorpay_payment_id,
      };
      const res = await fetch("http://localhost:8185/api/payments/make", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentData),
      });

      if (res.ok) {
        alert("Payment successful and recorded!");
      } else {
        alert("Payment recorded failed!");
      }
    },
    theme: {
      color: "#3399cc",
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};

  return (
    <div className="container mt-5">
      <h2>My Added Tours</h2>

      {selectedTour ? (
        <div className="mt-4">
          <h4>Confirm Your Booking</h4>
          <BookingForm
            selectedTour={selectedTour}
            onBookingSuccess={handleBookingSuccess}
          />
        </div>
      ) : (
        <div className="row">
          {myTours.length === 0 ? (
            <p>No tours added yet!</p>
          ) : (
            myTours.map((tour) => (
              <div className="col-md-4" key={tour.id}>
                <div className="card mb-4">
                  <img
                    src={tour.imageUrl}
                    className="card-img-top"
                    alt={tour.location}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{tour.location}</h5>
                    <p className="card-text">{tour.description}</p>
                    <p>Price: ₹{tour.price}</p>
                    <button
                      className="btn btn-danger me-2"
                      onClick={() => removeTour(tour.id)}
                    >
                      Remove
                    </button>
                    {userId ? (
                      <button className="btn btn-success" onClick={() => setSelectedTour(tour)}>
                        Book
                      </button>
                    ) : (
                      <button className="btn btn-secondary" onClick={() => alert("Please log in to book a tour")}>
                        Login to Book
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <hr />

      <h2>My Booked Tours</h2>
      {bookedTours.length === 0 ? (
        <p>No bookings yet!</p>
      ) : (
        <div className="row">
          {bookedTours.map((booking) => (
            <div className="col-md-4" key={booking.id}>
              <div className="card mb-4">
                <div className="card-body">
                  <h5 className="card-title">Booking ID: {booking.id}</h5>
                  <p>Tour ID: {booking.tourId}</p>
                  <p>Travel Date: {booking.travelDate}</p>
                  <p>Persons: {booking.numPersons}</p>
                  <p>Amount: {booking.totalAmount}</p>
                  <p>Status: {booking.status}</p>
                  <p>Payment: {booking.paymentStatus}</p>
                  {booking.paymentStatus === "UNPAID" && (
                    // <Payment
                    //   bookingId={booking.id}
                    //   amount={booking.totalAmount}
                    //   onSuccess={fetchBookings}
                    // />
                    <button className="btn btn-primary" onClick={() => handlePayment(booking.id, booking.totalAmount)}>
                    Pay Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyTours;
