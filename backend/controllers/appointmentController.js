const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const appointmentEvents = require("../events/appointmentEvents");

exports.bookAppointment = async (req, res, next) => {
    try {
        const { doctorId, date, timeSlot, visitType } = req.body;

        const doctor = await Doctor.findById(doctorId);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        if (!doctor.isAvailable) {
            return res.status(400).json({
                success: false,
                message: "Doctor is not available"
            });
        }

        const appointmentDate = new Date(date);
        appointmentDate.setHours(0, 0, 0, 0);

        const existingAppointment = await Appointment.findOne({
            doctorId,
            date: appointmentDate,
            timeSlot,
            status: { $ne: "cancelled" }
        });

        if (existingAppointment) {
            return res.status(409).json({
                success: false,
                message: "This time slot is already booked"
            });
        }

        const appointment = await Appointment.create({
            appointmentNo: "APT" + Date.now(),
            patientId: req.user.id,
            doctorId,
            date: appointmentDate,
            timeSlot,
            visitType: visitType || "in-person",
            fee: doctor.consultationFee
        });

        appointmentEvents.emit("appointment-booked", appointment);

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            appointment
        });
    } catch (error) {
        next(error);
    }
};

exports.getMyAppointments = async (req, res, next) => {
    try {
        const appointments = await Appointment.find({
            patientId: req.user.id
        })
            .populate("doctorId", "name specialization consultationFee")
            .sort({ date: -1 });

        res.json({
            success: true,
            count: appointments.length,
            appointments
        });
    } catch (error) {
        next(error);
    }
};

exports.cancelAppointment = async (req, res, next) => {
    try {
        const appointment = await Appointment.findOne({
            _id: req.params.id,
            patientId: req.user.id
        });

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        if (["completed", "cancelled"].includes(appointment.status)) {
            return res.status(400).json({
                success: false,
                message: "Appointment cannot be cancelled"
            });
        }

        appointment.status = "cancelled";
        await appointment.save();

        appointmentEvents.emit("appointment-cancelled", appointment);

        res.json({
            success: true,
            message: "Appointment cancelled successfully",
            appointment
        });
    } catch (error) {
        next(error);
    }
};

exports.updateAppointmentStatus = async (req, res, next) => {
    try {
        const allowedStatuses = [
            "checked-in",
            "in-consultation",
            "completed",
            "cancelled"
        ];

        if (!allowedStatuses.includes(req.body.status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment status"
            });
        }

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        if (req.body.status === "cancelled") {
            appointmentEvents.emit("appointment-cancelled", appointment);
        }

        res.json({
            success: true,
            message: "Appointment status updated",
            appointment
        });
    } catch (error) {
        next(error);
    }
};