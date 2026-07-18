const express = require("express");
const router = express.Router();
const { getAttendance, checkIn, checkOut, deleteAttendance } = require("../controllers/attendanceController");
const { protect } = require("../middleware/auth");

router.route("/").get(protect, getAttendance).post(protect, checkIn);
router.put("/:id/checkout", protect, checkOut);
router.delete("/:id", protect, deleteAttendance);

module.exports = router;
