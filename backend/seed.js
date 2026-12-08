require("dotenv").config();

const mongoose = require("mongoose");
const Doctor = require("./models/Doctor");

const doctors = [
    {
        name: "Dr. Aarav Shah",
        specialization: "Cardiologist",
        consultationFee: 800,
        isAvailable: true
    },
    {
        name: "Dr. Riya Patel",
        specialization: "Dermatologist",
        consultationFee: 600,
        isAvailable: true
    },
    {
        name: "Dr. Kabir Mehta",
        specialization: "Neurologist",
        consultationFee: 1000,
        isAvailable: true
    },
    {
        name: "Dr. Ananya Desai",
        specialization: "Pediatrician",
        consultationFee: 500,
        isAvailable: true
    },
    {
        name: "Dr. Neel Joshi",
        specialization: "Orthopedic",
        consultationFee: 700,
        isAvailable: true
    }
];

async function seedDoctors() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Doctor.deleteMany({});
        await Doctor.insertMany(doctors);

        console.log("Doctors added successfully");
    } catch (error) {
        console.error(error);
    } finally {
        await mongoose.disconnect();
    }
}

seedDoctors();