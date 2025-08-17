
import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function Tours() {
  const [tours, setTours] = useState([]);
  
  useEffect(() => {
    axios.get("http://localhost:8185/api/tours")
      .then(res => setTours(res.data))
      .catch(err => console.error(err));
  }, []);

  const addToMyTours = (tour) => {
    const existingTours = JSON.parse(localStorage.getItem("myTours")) || [];
  
    // check with updated value
    const alreadyAdded = existingTours.some(t => t.id === tour.id);
  
    if (alreadyAdded) {
      toast.error("Tour already added!");
    } else {
      const updatedTours = [...existingTours, tour];
      localStorage.setItem("myTours", JSON.stringify(updatedTours));
      toast.success("Tour added!");
    }
  };
  


  return (
    <div className="container mt-5">
      <h2>Available Tours</h2>
      <div className="row">
        {tours.map(tour => (
          <div className="col-md-4" key={tour.id}>
            <div className="card mb-4">
              <img src={tour.imageUrl} className="card-img-top" alt={tour.location} />
              <div className="card-body">
                <h5 className="card-title">{tour.location}</h5>
                <p className="card-text">{tour.description}</p>
                <p>Price: ₹{tour.price}</p>
                <button className="btn btn-primary" onClick={() => addToMyTours(tour)}>Add My Tours</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tours;
