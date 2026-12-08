
const express = require("express");
const router = express.Router();

const { getCacheStats } = require("../controllers/cachecontroller");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

router.get("/stats", authGuard, authorize("agent"), getCacheStats);

module.exports = router;
