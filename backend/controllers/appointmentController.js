
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const appointmentEvents = require("../events/appointmentEvents");

const generateAppointmentNo = () => {
    return `MS${Date.now()}${Math.floor(1000 + Math.random() * 9000)}`;
};

const bookAppointment = async (req, res, next) => {
    try {
        const { doctorId, timeSlot, visitType } = req.body;
        const date = req.appointmentDate;

        const doctor = await Doctor.findById(doctorId);

        if (!doctor || !doctor.isAvailable) {
            return res.status(400).json({
                success: false,
                message: "Doctor does not exist or is unavailable"
            });
        }

        const existingAppointment = await Appointment.findOne({
            doctorId,
            date,
            timeSlot,
            status: { $ne: "cancelled" }
        });

        if (existingAppointment) {
            return res.status(409).json({
                success: false,
                message: "This doctor is already booked for the selected slot"
            });
        }

        const fee = Math.round(
            visitType === "video"
                ? doctor.consultationFee * 0.8
                : doctor.consultationFee
        );

        const appointment = await Appointment.create({
            appointmentNo: generateAppointmentNo(),
            patientId: req.user.id,
            doctorId,
            date,
            timeSlot,
            visitType,
            fee
        });

        appointmentEvents.emit("appointment-booked", {
            appointmentNo: appointment.appointmentNo,
            doctorName: doctor.name,
            date: appointment.date,
            timeSlot: appointment.timeSlot
        });

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            appointment
        });
    } catch (error) {
        next(error);
    }
};

const getMyAppointments = async (req, res, next) => {
    try {
        const appointments = await Appointment.find({
            patientId: req.user.id
        })
            .populate("doctorId", "name specialization")
            .sort({ date: -1 });

        res.status(200).json({
            success: true,
            appointments
        });
    } catch (error) {
        next(error);
    }
};

const cancelAppointment = async (req, res, next) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        if (appointment.patientId.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You cannot cancel another patient's appointment"
            });
        }

        if (appointment.status !== "booked") {
            return res.status(400).json({
                success: false,
                message: "Only booked appointments can be cancelled"
            });
        }

        appointment.status = "cancelled";
        await appointment.save();

        await appointment.populate("doctorId", "name specialization");

        res.status(200).json({
            success: true,
            message: "Appointment cancelled successfully",
            appointment
        });
    } catch (error) {
        next(error);
    }
};

const updateAppointmentStatus = async (req, res, next) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        const statusOrder = [
            "booked",
            "checked-in",
            "in-consultation",
            "completed"
        ];

        const currentIndex = statusOrder.indexOf(appointment.status);
        const requestedIndex = statusOrder.indexOf(req.body.status);

        if (
            currentIndex === -1 ||
            requestedIndex !== currentIndex + 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Appointment status must move forward one step at a time"
            });
        }

        appointment.status = req.body.status;
        await appointment.save();

        res.status(200).json({
            success: true,
            message: "Appointment status updated",
            appointment
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    bookAppointment,
    getMyAppointments,
    cancelAppointment,
    updateAppointmentStatus
};
