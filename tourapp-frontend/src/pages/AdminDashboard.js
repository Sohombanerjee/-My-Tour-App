import React, { useState, useEffect } from "react";
import axios from "axios";
 import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("userRole");

    if (role !== "ADMIN") {
      alert("Access denied. Admins only.");
      navigate("/"); // redirect to home or login
    }
  }, [navigate]);


  const [tours, setTours] = useState([]);
  const [newTour, setNewTour] = useState({
     location: "", price: "", description: "", imageUrl: "",
  });
   const [editTour, setEditTour] = useState(null);
   
  const fetchTours = () => {
    axios.get("http://localhost:8185/api/tours")
      .then((res) => setTours(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchTours();
  }, []);

  const handleChange = (e) => {
    setNewTour({ ...newTour, [e.target.name]: e.target.value });
  };

  const handleAddTour = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8185/api/tours/create", newTour)
      .then(() => {
        fetchTours();
        setNewTour({location: "", price: "", description: "", imageUrl: "" });
      })
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8185/api/tours/delete/${id}`)
      .then(() => fetchTours())
      .catch((err) => console.error(err));
  };

  const handleEditChange = (e) => {
    setEditTour({ ...editTour, [e.target.name]: e.target.value });
  };

  const updateTour = () => {
    axios.put(`http://localhost:8185/api/tours/edit/${editTour.id}`, editTour)
      .then(() => {
        setEditTour(null);
        fetchTours();
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="container mt-5">
      <h2>Admin Dashboard</h2>

      {/* Add Tour Form */}
      <form onSubmit={handleAddTour}>
        <input type="text" name="location" placeholder="Location" value={newTour.location} onChange={handleChange} />
        <input type="text" name="price" placeholder="Price" value={newTour.price} onChange={handleChange} />
        <input type="text" name="description" placeholder="Description" value={newTour.description} onChange={handleChange} />
        <input type="text"  name="imageUrl" placeholder="Image URL" value={newTour.imageUrl} onChange={handleChange} />
        <button type="submit">Add Tour</button>
      </form>

      {/* Tour Cards */}
      <div className="row mt-4">
        {tours.map((tour) => (
          <div className="col-md-6" key={tour.id}>
            <div className="card mb-3">
              <img src={tour.imageUrl} className="card-img-top" alt={tour.location} onError={(e) => e.target.style.display='none'} />
              <div className="card-body">
                <p>{tour.description}</p>
                <p><strong>Location:</strong> {tour.location}</p>
                <p><strong>Price:</strong> ₹{tour.price}</p>
                <button className="btn btn-danger me-2" onClick={() => handleDelete(tour.id)}>Delete</button>
                <button className="btn btn-primary" onClick={() => setEditTour(tour)}>Edit</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editTour && (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15, 15, 15, 0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content p-4">
              <h4>Edit Tour</h4>
              <input type="text" name="location" value={editTour.location} onChange={handleEditChange} placeholder="Location" />
              <input type="text" name="price" value={editTour.price} onChange={handleEditChange} placeholder="Price" />
              <input type="text" name="description" value={editTour.description} onChange={handleEditChange} placeholder="Description" />
              <input type="text"name="imageUrl" value={editTour.imageUrl} onChange={handleEditChange} placeholder="Image URL" />
              <div className="mt-3">
                <button className="btn btn-success me-2" onClick={updateTour}>Update</button>
                <button className="btn btn-secondary" onClick={() => setEditTour(null)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
