const express = require("express");
const router = express.Router();

const {
    getDoctors,
    updateAvailability
} = require("../controllers/doctorController");

const authGuard = require("../middleware/authGuard");

router.get("/", getDoctors);
router.patch("/:id", authGuard, updateAvailability);

module.exports = router;