
function ParcelCard({
  _id,
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel
}) {
  const statusColors = {
    booked: "#2878d0",
    "in-transit": "#ed941f",
    "out-for-delivery": "#8b55c7",
    delivered: "#269b55",
    cancelled: "#777777"
  };

  return (
    <div className="parcel-card">
      <div className="parcel-header">
        <h3>{trackingId}</h3>

        <span
          className="status-pill"
          style={{
            backgroundColor: statusColors[status] || "#777"
          }}
        >
          {status}
        </span>
      </div>

      <p><strong>Destination:</strong> {destinationCity}</p>
      <p><strong>Weight:</strong> {weightKg} kg</p>
      <p><strong>Service:</strong> {serviceType}</p>
      <p><strong>Charge:</strong> ₹{charge}</p>

      {serviceType === "express" && (
        <span className="express-tag">EXPRESS</span>
      )}

      {status === "booked" && (
        <button
          className="cancel-button"
          onClick={() => onCancel(trackingId)}
        >
          Cancel Parcel
        </button>
      )}
    </div>
  );
}

export default ParcelCard;
