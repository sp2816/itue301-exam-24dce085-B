const Doctor = require("../models/Doctor");
const doctorCache = require("../cache/doctorCache");

exports.getDoctors = async (req, res, next) => {
    try {
        const cachedDoctors = doctorCache.get("doctors");

        if (cachedDoctors) {
            return res.json({
                success: true,
                source: "cache",
                doctors: cachedDoctors
            });
        }

        const doctors = await Doctor.find();

        doctorCache.set("doctors", doctors);

        res.json({
            success: true,
            source: "database",
            doctors
        });
    } catch (error) {
        next(error);
    }
};

exports.updateAvailability = async (req, res, next) => {
    try {
        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            { isAvailable: req.body.isAvailable },
            { new: true, runValidators: true }
        );

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        doctorCache.del("doctors");

        res.json({
            success: true,
            message: "Availability updated",
            doctor
        });
    } catch (error) {
        next(error);
    }
};