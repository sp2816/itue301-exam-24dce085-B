const express = require("express");
const router = express.Router();

const {
    bookAppointment,
    getMyAppointments,
    cancelAppointment,
    updateAppointmentStatus
} = require("../controllers/appointmentController");

const authGuard = require("../middleware/authGuard");
const validateAppointment = require("../middleware/validateAppointment");
const authorize = require("../middleware/authorize");

router.post("/", authGuard, validateAppointment, bookAppointment);
router.get("/my", authGuard, getMyAppointments);
router.patch("/:id/cancel", authGuard, cancelAppointment);
router.patch(
    "/:id/status",
    authGuard,
    authorize("doctor", "admin"),
    updateAppointmentStatus
);

module.exports = router;