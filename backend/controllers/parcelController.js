const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");

exports.createParcel = async (req, res, next) => {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    const hub = await Hub.findById(originHubId);

    if (!hub || !hub.isOperational) {
      return res.status(400).json({
        success: false,
        message: "Selected origin hub is unavailable"
      });
    }

    const service = serviceType || "standard";
    const baseCharge = 50 + 20 * weightKg;
    const charge = Math.round(
      baseCharge * (service === "express" ? 1.5 : 1)
    );

    const trackingId =
      "SP" + Date.now() + Math.floor(1000 + Math.random() * 9000);

    const parcel = await Parcel.create({
      trackingId,
      customerId: req.user.id,
      originHubId,
      destinationCity,
      weightKg,
      serviceType: service,
      charge
    });

    res.status(201).json({
      success: true,
      message: "Parcel booked successfully",
      parcel
    });
  } catch (error) {
    next(error);
  }
};

exports.getMyParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find({
      customerId: req.user.id
    })
      .populate("originHubId", "name city")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: parcels.length,
      parcels
    });
  } catch (error) {
    next(error);
  }
};

exports.cancelParcel = async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot cancel another customer's parcel"
      });
    }

    if (parcel.status !== "booked") {
      return res.status(400).json({
        success: false,
        message: "Only booked parcels can be cancelled"
      });
    }

    parcel.status = "cancelled";
    await parcel.save();

    res.status(200).json({
      success: true,
      message: "Parcel cancelled successfully",
      parcel
    });
  } catch (error) {
    next(error);
  }
};

exports.updateParcelStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowedStatuses = [
      "booked",
      "in-transit",
      "out-for-delivery",
      "delivered"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid parcel status"
      });
    }

    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    const currentIndex = allowedStatuses.indexOf(parcel.status);
    const nextIndex = allowedStatuses.indexOf(status);

    if (nextIndex !== currentIndex + 1) {
      return res.status(400).json({
        success: false,
        message: "Parcel status can only move to the next stage"
      });
    }

    parcel.status = status;
    await parcel.save();

    res.status(200).json({
      success: true,
      message: "Parcel status updated successfully",
      parcel
    });
  } catch (error) {
    next(error);
  }
};
