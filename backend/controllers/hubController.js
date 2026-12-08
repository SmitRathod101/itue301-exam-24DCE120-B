const Hub = require("../models/Hub");

exports.getHubs = async (req, res, next) => {
  try {
    const hubs = await Hub.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: hubs.length,
      hubs
    });
  } catch (error) {
    next(error);
  }
};

exports.updateHub = async (req, res, next) => {
  try {
    const { isOperational } = req.body;

    if (typeof isOperational !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isOperational must be true or false"
      });
    }

    const hub = await Hub.findByIdAndUpdate(
      req.params.id,
      { isOperational },
      { new: true, runValidators: true }
    );

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: "Hub not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Hub updated successfully",
      hub
    });
  } catch (error) {
    next(error);
  }
};
