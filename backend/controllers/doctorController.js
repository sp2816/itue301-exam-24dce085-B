
const Doctor = require("../models/Doctor");
const NodeCache = require("node-cache");

const doctorCache = new NodeCache({ stdTTL: 60 });

const getDoctors = async (req, res, next) => {
    try {
        const cachedDoctors = doctorCache.get("doctors:all");

        if (cachedDoctors) {
            res.set("X-Cache", "HIT");

            return res.status(200).json({
                success: true,
                doctors: cachedDoctors
            });
        }

        const doctors = await Doctor.find().select(
            "name specialization consultationFee isAvailable"
        );

        doctorCache.set("doctors:all", doctors);

        res.set("X-Cache", "MISS");

        res.status(200).json({
            success: true,
            doctors
        });
    } catch (error) {
        next(error);
    }
};

const updateDoctor = async (req, res, next) => {
    try {
        const doctor = await Doctor.findById(req.params.id);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        doctor.isAvailable = !doctor.isAvailable;
        await doctor.save();

        doctorCache.del("doctors:all");

        res.status(200).json({
            success: true,
            message: "Doctor availability updated",
            doctor
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getDoctors, updateDoctor };
