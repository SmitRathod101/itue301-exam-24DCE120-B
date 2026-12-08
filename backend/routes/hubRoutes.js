
const express = require("express");
const router = express.Router();

const { getHubs, updateHub } = require("../controllers/hubController");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

router.get("/", getHubs);
router.patch("/:id", authGuard, authorize("agent"), updateHub);

module.exports = router;
