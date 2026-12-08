import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CalendarDays, Clock3, MapPin, Video } from "lucide-react";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";
import DoctorCard from "../components/DoctorCard";

const slots = [
    "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "12:00", "12:30"
];

export default function BookAppointmentPage() {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [doctors, setDoctors] = useState([]);
    const [doctor, setDoctor] = useState(null);
    const [date, setDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");
    const [visitType, setVisitType] = useState("in-person");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        apiRequest("/doctors")
            .then(data => {
                setDoctors(data.doctors || []);
                if (id) {
                    setDoctor((data.doctors || []).find(item => item._id === id) || null);
                }
            })
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    const handleBooking = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!user) {
            navigate("/login");
            return;
        }

        if (!doctor || !date || !timeSlot) {
            setError("Please select a doctor, date and time slot.");
            return;
        }

        setSaving(true);

        try {
            await apiRequest("/appointments", {
                method: "POST",
                body: JSON.stringify({
                    doctorId: doctor._id,
                    date,
                    timeSlot,
                    visitType
                })
            });

            setMessage("Appointment booked successfully!");
            setTimeout(() => navigate("/appointments"), 1000);
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="page-loading">Loading doctors...</div>;
    }

    if (!id) {
        return (
            <main className="page-container">
                <section className="hero">
                    <div>
                        <span className="eyebrow">YOUR HEALTH, OUR PRIORITY</span>
                        <h1>Find the right doctor.<br /><span>Feel better sooner.</span></h1>
                        <p>Connect with trusted specialists and book your appointment in just a few clicks.</p>
                    </div>
                    <div className="hero-art">
                        <div className="hero-circle"><span>+</span></div>
                        <div className="hero-note">Care made simple <span>♥</span></div>
                    </div>
                </section>

                <section className="section-heading">
                    <div>
                        <span className="eyebrow">OUR SPECIALISTS</span>
                        <h2>Meet our doctors</h2>
                        <p>Choose a specialist who is right for you.</p>
                    </div>
                    <span className="result-count">{doctors.length} doctors</span>
                </section>

                {error && <div className="error-message">{error}</div>}

                <div className="doctor-grid">
                    {doctors.map(item => (
                        <DoctorCard key={item._id} doctor={item} />
                    ))}
                </div>

                {doctors.length === 0 && (
                    <div className="empty-state">No doctors are available right now.</div>
                )}
            </main>
        );
    }

    if (!doctor) {
        return <div className="empty-state">Doctor not found or unavailable.</div>;
    }

    return (
        <main className="page-container narrow-container">
            <section className="section-heading">
                <div>
                    <span className="eyebrow">BOOK YOUR VISIT</span>
                    <h2>Schedule an appointment</h2>
                    <p>Choose a convenient date and time.</p>
                </div>
            </section>

            <div className="booking-layout">
                <div className="booking-doctor">
                    <div className="doctor-avatar"><span>+</span></div>
                    <span className="specialty">{doctor.specialization}</span>
                    <h3>{doctor.name}</h3>
                    <p>Consultation fee</p>
                    <strong>₹{doctor.consultationFee}</strong>
                </div>

                <form className="booking-form" onSubmit={handleBooking}>
                    {error && <div className="error-message">{error}</div>}
                    {message && <div className="success-message">{message}</div>}

                    <label><CalendarDays size={17} /> Select date</label>
                    <input
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        required
                    />

                    <label><Clock3 size={17} /> Select time slot</label>
                    <div className="slot-grid">
                        {slots.map(slot => (
                            <button
                                type="button"
                                key={slot}
                                className={`slot-btn ${timeSlot === slot ? "selected" : ""}`}
                                onClick={() => setTimeSlot(slot)}
                            >
                                {slot}
                            </button>
                        ))}
                    </div>

                    <label>Visit type</label>
                    <div className="visit-options">
                        <button
                            type="button"
                            className={visitType === "in-person" ? "visit-option active" : "visit-option"}
                            onClick={() => setVisitType("in-person")}
                        >
                            <MapPin size={17} /> In person
                        </button>
                        <button
                            type="button"
                            className={visitType === "video" ? "visit-option active" : "visit-option"}
                            onClick={() => setVisitType("video")}
                        >
                            <Video size={17} /> Video
                        </button>
                    </div>

                    <button className="submit-btn" disabled={saving}>
                        {saving ? "Booking..." : "Confirm Appointment"}
                    </button>
                </form>
            </div>
        </main>
    );
}