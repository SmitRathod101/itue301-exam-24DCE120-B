
import { useState } from "react";
import ParcelCard from "../components/ParcelCard";

function MyParcelsPage() {
  const [parcels, setParcels] = useState([
    {
      trackingId: "SP10001",
      destinationCity: "Ahmedabad",
      weightKg: 2,
      serviceType: "express",
      status: "booked",
      charge: 135
    },
    {
      trackingId: "SP10002",
      destinationCity: "Surat",
      weightKg: 3,
      serviceType: "standard",
      status: "in-transit",
      charge: 110
    }
  ]);

  const [filter, setFilter] = useState("all");

  const handleCancel = (trackingId) => {
    setParcels((previousParcels) =>
      previousParcels.map((parcel) =>
        parcel.trackingId === trackingId
          ? { ...parcel, status: "cancelled" }
          : parcel
      )
    );
  };

  const filteredParcels = filter === "all"
    ? parcels
    : parcels.filter((parcel) => parcel.status === filter);

  return (
    <div className="page-container">
      <h1>My Parcels</h1>

      <label>Filter by Status</label>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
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
            key={parcel.trackingId}
            {...parcel}
            onCancel={handleCancel}
          />
        ))}

        {filteredParcels.length === 0 && <p>No parcels found.</p>}
      </div>
    </div>
  );
}

export default MyParcelsPage;
