
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API_URL from "../api";

function BookParcelPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [originHub, setOriginHub] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const estimatedCharge = weightKg
    ? Math.round(
        (50 + 20 * Number(weightKg)) *
        (serviceType === "express" ? 1.5 : 1)
      )
    : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/v1/parcels`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          originHubId: originHub,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType
        })
      });

      if (response.status === 401) {
        logout();
        navigate("/", { replace: true });
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Parcel booking failed");
      }

      const parcel = data.parcel || data.data?.parcel;

      setMessage(
        `Parcel booked successfully! Tracking ID: ${parcel.trackingId}`
      );

      setOriginHub("");
      setDestinationCity("");
      setWeightKg("");
      setServiceType("standard");
    } catch (err) {
      setError(err.message || "Unable to book parcel");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Book a Parcel</h1>

      <form className="parcel-form" onSubmit={handleSubmit}>
        <label>Origin Hub ID</label>
        <input
          value={originHub}
          onChange={(e) => setOriginHub(e.target.value)}
          placeholder="Enter origin hub ID"
          required
        />

        <label>Destination City</label>
        <input
          value={destinationCity}
          onChange={(e) => setDestinationCity(e.target.value)}
          placeholder="Enter destination city"
          required
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          min="0.1"
          max="30"
          step="0.1"
          value={weightKg}
          onChange={(e) => setWeightKg(e.target.value)}
          required
        />

        <label>Service Type</label>
        <select
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
        >
          <option value="standard">Standard</option>
          <option value="express">Express</option>
        </select>

        <div className="charge-box">
          Estimated Charge: ₹{estimatedCharge}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Parcel"}
        </button>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
      </form>
    </div>
  );
}

export default BookParcelPage;
