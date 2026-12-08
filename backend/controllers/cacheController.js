const cache = require("../config/cache");

exports.getCacheStats = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Cache statistics retrieved successfully",
    stats: cache.getStats()
  });
};