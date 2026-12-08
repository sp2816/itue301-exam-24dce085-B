import { useEffect, useState } from "react";
import { CalendarCheck, RefreshCw } from "lucide-react";
import { apiRequest } from "../api";
import AppointmentCard from "../components/AppointmentCard";

export default function MyAppointmentsPage() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadAppointments = async () => {
        setLoading(true);
        setError("");

        try {
            const data = await apiRequest("/appointments/my");
            setAppointments(data.appointments || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAppointments();
    }, []);

    const cancelAppointment = async (id) => {
        if (!window.confirm("Are you sure you want to cancel this appointment?")) {
            return;
        }

        try {
            await apiRequest(`/appointments/${id}/cancel`, {
                method: "PATCH"
            });

            await loadAppointments();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <main className="page-container">
            <section className="section-heading">
                <div>
                    <span className="eyebrow">YOUR HEALTH JOURNEY</span>
                    <h2>My appointments</h2>
                    <p>Keep track of your upcoming and previous visits.</p>
                </div>

                <button className="outline-btn" onClick={loadAppointments}>
                    <RefreshCw size={16} /> Refresh
                </button>
            </section>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
                <div className="page-loading">Loading your appointments...</div>
            ) : appointments.length > 0 ? (
                <div className="appointment-grid">
                    {appointments.map(appointment => (
                        <AppointmentCard
                            key={appointment._id}
                            appointment={appointment}
                            onCancel={cancelAppointment}
                        />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <CalendarCheck size={42} />
                    <h3>No appointments yet</h3>
                    <p>Your booked appointments will appear here.</p>
                </div>
            )}
        </main>
    );
}