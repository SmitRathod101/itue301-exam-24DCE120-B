
import { useState } from "react";

function BookParcelPage() {
  const [originHub, setOriginHub] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");

  const estimatedCharge = weightKg
    ? Math.round(
        (50 + 20 * Number(weightKg)) *
        (serviceType === "express" ? 1.5 : 1)
      )
    : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Estimated charge: ₹${estimatedCharge}`);
  };

  return (
    <div className="page-container">
      <h1>Book a Parcel</h1>

      <form className="parcel-form" onSubmit={handleSubmit}>
        <label>Origin Hub</label>
        <input
          value={originHub}
          onChange={(e) => setOriginHub(e.target.value)}
          placeholder="Enter origin hub"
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

        <button type="submit">Book Parcel</button>
      </form>
    </div>
  );
}

export default BookParcelPage;
