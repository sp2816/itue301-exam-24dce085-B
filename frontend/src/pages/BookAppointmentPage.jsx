
import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";

const slots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30"
];

export default function BookAppointmentPage() {
    const { token } = useAuth();

    const [doctors, setDoctors] = useState([]);
    const [doctorId, setDoctorId] = useState("");
    const [date, setDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");
    const [visitType, setVisitType] = useState("in-person");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const loadDoctors = async () => {
            setLoading(true);
            setError("");

            try {
                const data = await apiRequest("/doctors");
                setDoctors(data.doctors || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadDoctors();
    }, []);

    const selectedDoctor = doctors.find(doctor => doctor._id === doctorId);

    const payableFee = selectedDoctor
        ? Math.round(
            visitType === "video"
                ? selectedDoctor.consultationFee * 0.8
                : selectedDoctor.consultationFee
        )
        : 0;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!selectedDoctor) {
            setError("Please select a doctor.");
            return;
        }

        setSaving(true);

        try {
            const data = await apiRequest(
                "/appointments",
                {
                    method: "POST",
                    body: JSON.stringify({
                        doctorId,
                        date,
                        timeSlot,
                        visitType
                    })
                },
                token
            );

            const appointment = data.appointment || data;
            setSuccess(
                `Appointment booked successfully! Appointment number: ${appointment.appointmentNo}`
            );

            setDoctorId("");
            setDate("");
            setTimeSlot("");
            setVisitType("in-person");
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="page-loading">Loading doctors...</div>;
    }

    return (
        <main className="page-container narrow-container">
            <section className="section-heading">
                <div>
                    <span className="eyebrow">MEDISLOT CLINIC</span>
                    <h2>Book an appointment</h2>
                    <p>Select your doctor and preferred appointment slot.</p>
                </div>
            </section>

            <form className="booking-form" onSubmit={handleSubmit}>
                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <label htmlFor="doctor">Select doctor</label>
                <select
                    id="doctor"
                    value={doctorId}
                    onChange={e => setDoctorId(e.target.value)}
                    required
                >
                    <option value="">Choose a doctor</option>
                    {doctors.filter(doctor => doctor.isAvailable).map(doctor => (
                        <option key={doctor._id} value={doctor._id}>
                            {doctor.name} — {doctor.specialization} — ₹{doctor.consultationFee}
                        </option>
                    ))}
                </select>

                <label htmlFor="date">Select date</label>
                <input
                    id="date"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    required
                />

                <label htmlFor="timeSlot">Select time slot</label>
                <select
                    id="timeSlot"
                    value={timeSlot}
                    onChange={e => setTimeSlot(e.target.value)}
                    required
                >
                    <option value="">Choose a time</option>
                    {slots.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                    ))}
                </select>

                <label htmlFor="visitType">Visit type</label>
                <select
                    id="visitType"
                    value={visitType}
                    onChange={e => setVisitType(e.target.value)}
                >
                    <option value="in-person">In-person</option>
                    <option value="video">Video</option>
                </select>

                <div className="payable-fee">
                    Payable fee: ₹{payableFee}
                </div>

                <button className="submit-btn" disabled={saving || !selectedDoctor}>
                    {saving ? "Booking..." : "Confirm Appointment"}
                </button>
            </form>
        </main>
    );
}
