
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { customer, role, logout } = useAuth();
  const navigate = useNavigate();

  if (!customer) return null;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2>SwiftParcel</h2>

      <div className="nav-links">
        <Link to="/book">Book Parcel</Link>
        <Link to="/my-parcels">My Parcels</Link>

        {role === "agent" && <Link to="/agent">Agent Panel</Link>}

        <span>Welcome, {customer.name}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default NavBar;
