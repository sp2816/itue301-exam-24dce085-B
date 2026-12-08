
import { useState } from "react";
import { Stethoscope, ClipboardCheck } from "lucide-react";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";

const nextStatuses = [
    "checked-in",
    "in-consultation",
    "completed"
];

export default function DoctorPanel() {
    const { token, logout } = useAuth();
    const [appointmentId, setAppointmentId] = useState("");
    const [status, setStatus] = useState("checked-in");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const updateStatus = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");
        setLoading(true);

        try {
            const data = await apiRequest(`/appointments/${appointmentId}/status`, {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });

            setMessage(data.message || "Appointment status updated successfully");
            setAppointmentId("");
        } catch (err) {
            if (err.message.toLowerCase().includes("token")) {
                logout();
                window.location.href = "/";
                return;
            }

            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="page-container narrow-container">
            <section className="section-heading">
                <div>
                    <span className="eyebrow">DOCTOR WORKSPACE</span>
                    <h2>Doctor Panel</h2>
                    <p>Manage the progress of your patient visits.</p>
                </div>
                <Stethoscope size={42} />
            </section>

            <section className="booking-form doctor-panel-form">
                <h3><ClipboardCheck size={20} /> Update appointment status</h3>
                <p>Enter the appointment document ID and select its next status.</p>

                {message && <div className="success-message">{message}</div>}
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={updateStatus}>
                    <label>Appointment ID</label>
                    <input
                        value={appointmentId}
                        onChange={e => setAppointmentId(e.target.value)}
                        placeholder="Enter appointment MongoDB ID"
                        required
                    />

                    <label>Next status</label>
                    <select
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                    >
                        {nextStatuses.map(item => (
                            <option key={item} value={item}>{item}</option>
                        ))}
                    </select>

                    <button className="submit-btn" disabled={loading}>
                        {loading ? "Updating..." : "Update Status"}
                    </button>
                </form>
            </section>
        </main>
    );
}
