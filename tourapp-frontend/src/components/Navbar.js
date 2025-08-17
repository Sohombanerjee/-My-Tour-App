import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId"); // or "userEmail" or "userRole"

  const handleLogout = () => {
     localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-dark border-bottom border-body" data-bs-theme="dark">
      <div className="container-fluid">
        <Link className="navbar-brand text-white" to="/">
        <img src="/logo1.jpeg"width="30px" alt="logo"></img>
        Banerjee Tourism
        </Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/tours">Tours</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/admin">AdminDashboard</Link>
            </li>
            {/* <li className="nav-item">
              <Link className="nav-link text-white" to="/login">Login</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/register">Register</Link>
            </li> */}
            {!userId && (
              <>
              <li className="nav-item">
              <Link className="nav-link text-white" to="/login">Login</Link>
              </li>
              <li className="nav-item">
              <Link className="nav-link text-white" to="/register">Register</Link>
              </li>
              </>
            )}
            <li className="nav-item">
              <Link className="nav-link text-white" to="/mytours">MyTours</Link>
            </li>

            {userId && (
              <li className="nav-item">
                  <button className="btn btn-warning ms-2" onClick={handleLogout}>Logout</button>
              </li>
            )}

             
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

