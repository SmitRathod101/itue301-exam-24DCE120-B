
const Hub = require("../models/Hub");
const cache = require("../config/cache");

exports.getHubs = async (req, res, next) => {
  try {
    const cachedHubs = cache.get("all_hubs");

    if (cachedHubs) {
      console.log("[Cache] Hubs cache HIT");
      return res.status(200).json(cachedHubs);
    }

    console.log("[Cache] Hubs cache MISS");

    const hubs = await Hub.find().sort({ name: 1 });

    const response = {
      success: true,
      count: hubs.length,
      hubs
    };

    cache.set("all_hubs", response);

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

exports.updateHub = async (req, res, next) => {
  try {
    const { isOperational } = req.body;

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

    cache.del("all_hubs");

    res.status(200).json({
      success: true,
      message: "Hub status updated successfully",
      hub
    });
  } catch (error) {
    next(error);
  }
};
