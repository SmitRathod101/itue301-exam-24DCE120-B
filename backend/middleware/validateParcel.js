module.exports = (req, res, next) => {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body;

  if (!originHubId || !destinationCity || weightKg === undefined) {
    return res.status(400).json({
      success: false,
      message: "Origin hub, destination city and weight are required"
    });
  }

  if (
    typeof weightKg !== "number" ||
    !Number.isFinite(weightKg) ||
    weightKg < 0.1 ||
    weightKg > 30
  ) {
    return res.status(400).json({
      success: false,
      message: "Weight must be between 0.1 and 30 kg"
    });
  }

  if (
    serviceType !== undefined &&
    !["standard", "express"].includes(serviceType)
  ) {
    return res.status(400).json({
      success: false,
      message: "Service type must be standard or express"
    });
  }

  next();
};
