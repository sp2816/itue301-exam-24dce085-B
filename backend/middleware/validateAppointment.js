
const mongoose = require("mongoose");

const allowedSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30"
];

const validateAppointment = (req, res, next) => {
    const { doctorId, date, timeSlot, visitType } = req.body;

    if (!mongoose.isValidObjectId(doctorId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid doctor ID"
        });
    }

    if (!date || isNaN(Date.parse(date))) {
        return res.status(400).json({
            success: false,
            message: "A valid appointment date is required"
        });
    }

    const parsedDate = new Date(date);

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const appointmentDate = new Date(Date.UTC(
        parsedDate.getUTCFullYear(),
        parsedDate.getUTCMonth(),
        parsedDate.getUTCDate()
    ));

    if (appointmentDate < today) {
        return res.status(400).json({
            success: false,
            message: "Appointment date cannot be in the past"
        });
    }

    if (!allowedSlots.includes(timeSlot)) {
        return res.status(400).json({
            success: false,
            message: "Invalid appointment time slot"
        });
    }

    if (!["in-person", "video"].includes(visitType)) {
        return res.status(400).json({
            success: false,
            message: "Invalid visit type"
        });
    }

    req.appointmentDate = appointmentDate;
    next();
};

module.exports = validateAppointment;
