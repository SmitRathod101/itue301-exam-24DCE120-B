
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ParcelCard from "../components/ParcelCard";
import { useAuth } from "../context/AuthContext";
import API_URL from "../api";

function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchParcels = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/v1/parcels/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (response.status === 401) {
          logout();
          navigate("/", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to load parcels");
        }

        const data = await response.json();

        setParcels(data.parcels || data.data?.parcels || []);
      } catch (err) {
        setError("Unable to load your parcels. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchParcels();
    }
  }, [token, logout, navigate]);

  const handleCancel = async (trackingId) => {
    try {
      const parcel = parcels.find(
        (item) => item.trackingId === trackingId
      );

      if (!parcel) return;

      const response = await fetch(
        `${API_URL}/api/v1/parcels/${parcel._id}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      if (response.status === 401) {
        logout();
        navigate("/", { replace: true });
        return;
      }

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || "Unable to cancel parcel");
      }

      const result = await response.json();
      const updatedParcel = result.parcel || result.data?.parcel;

      setParcels((previousParcels) =>
        previousParcels.map((item) =>
          item._id === parcel._id
            ? { ...item, ...updatedParcel, status: updatedParcel?.status || "cancelled" }
            : item
        )
      );
    } catch (err) {
      alert(err.message || "Unable to cancel parcel");
    }
  };

  const filteredParcels =
    filter === "all"
      ? parcels
      : parcels.filter((parcel) => parcel.status === filter);

  if (loading) {
    return <div className="page-container">Loading parcels...</div>;
  }

  if (error) {
    return <div className="page-container error-message">{error}</div>;
  }

  return (
    <div className="page-container">
      <h1>My Parcels</h1>

      <label>Filter by Status</label>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option value="booked">Booked</option>
        <option value="in-transit">In Transit</option>
        <option value="out-for-delivery">Out for Delivery</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <div className="parcel-list">
        {filteredParcels.map((parcel) => (
          <ParcelCard
            key={parcel._id || parcel.trackingId}
            {...parcel}
            onCancel={handleCancel}
          />
        ))}

        {filteredParcels.length === 0 && (
          <p>No parcels found.</p>
        )}
      </div>
    </div>
  );
}

export default MyParcelsPage;
