
const parcelEvents = require("../events/parcelEvents");

parcelEvents.on("parcel-created", (parcel) => {
  setTimeout(() => {
    console.log("\n[Notification] New parcel booked");
    console.log("Tracking ID:", parcel.trackingId);
    console.log("Destination:", parcel.destinationCity);
    console.log("Customer ID:", parcel.customerId);
    console.log("Timestamp:", new Date().toISOString());
    console.log("[Notification] Processing completed\n");
  }, 2000);
});

parcelEvents.on("parcel-cancelled", (parcel) => {
  console.log("[Notification] Parcel cancelled:", parcel.trackingId);
});

parcelEvents.on("error", (error) => {
  console.error("[Parcel Event Error]", error.message);
});
