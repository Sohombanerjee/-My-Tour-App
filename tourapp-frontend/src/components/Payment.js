import React from "react";
import axios from "axios";

const Payment = () => {

  const handlePayment = async (bookingId, amount) => {
  const userId = localStorage.getItem("userId");

  const options = {
    key: "rzp_test_3CMAEHRIo9TzCM", // from Razorpay dashboard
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
    <button className="btn btn-primary" onClick={handlePayment}>
      Pay Now
    </button>
  );
};

export default Payment;
