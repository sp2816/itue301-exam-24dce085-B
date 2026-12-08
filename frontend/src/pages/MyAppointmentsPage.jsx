
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppointmentCard from "../components/AppointmentCard";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";

export default function MyAppointmentsPage() {
    const { token, logout } = useAuth();
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [typeFilter, setTypeFilter] = useState("All");

    useEffect(() => {
        const loadAppointments = async () => {
            setLoading(true);
            setError("");

            try {
                const data = await apiRequest("/appointments/my", {}, token);
                setAppointments(data.appointments || []);
            } catch (err) {
                if (err.status === 401) {
                    logout();
                    navigate("/", { replace: true });
                    return;
                }

                setError("Unable to load your appointments. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        loadAppointments();
    }, [token, logout, navigate]);

    const filteredAppointments = useMemo(() => {
        return appointments.filter(appointment =>
            (statusFilter === "All" || appointment.status === statusFilter) &&
            (typeFilter === "All" || appointment.visitType === typeFilter)
        );
    }, [appointments, statusFilter, typeFilter]);

    const cancelAppointment = async (appointmentNo) => {
        const selectedAppointment = appointments.find(
            appointment => appointment.appointmentNo === appointmentNo
        );

        if (!selectedAppointment) {
            return;
        }

        try {
            const data = await apiRequest(
                `/appointments/${selectedAppointment._id}/cancel`,
                { method: "PATCH" },
                token
            );

            const updatedAppointment = data.appointment || data.data?.appointment;

            if (updatedAppointment) {
                setAppointments(previous =>
                    previous.map(appointment =>
                        appointment._id === updatedAppointment._id
                            ? updatedAppointment
                            : appointment
                    )
                );
            } else {
                setAppointments(previous =>
                    previous.map(appointment =>
                        appointment._id === selectedAppointment._id
                            ? { ...appointment, status: "cancelled" }
                            : appointment
                    )
                );
            }
        } catch (err) {
            if (err.status === 401) {
                logout();
                navigate("/", { replace: true });
                return;
            }

            setError(err.message || "Unable to cancel the appointment.");
        }
    };

    return (
        <main className="page-container">
            <section className="section-heading">
                <div>
                    <span className="eyebrow">YOUR HEALTH JOURNEY</span>
                    <h2>My appointments</h2>
                    <p>View and manage your appointments.</p>
                </div>
            </section>

            <div className="filter-row">
                <div>
                    <label htmlFor="statusFilter">Filter by status</label>
                    <select
                        id="statusFilter"
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="booked">Booked</option>
                        <option value="checked-in">Checked-in</option>
                        <option value="in-consultation">In-consultation</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="typeFilter">Filter by visit type</label>
                    <select
                        id="typeFilter"
                        value={typeFilter}
                        onChange={e => setTypeFilter(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="in-person">In-person</option>
                        <option value="video">Video</option>
                    </select>
                </div>
            </div>

            {loading && <div className="page-loading">Loading your appointments...</div>}

            {!loading && error && (
                <div className="error-message">{error}</div>
            )}

            {!loading && !error && filteredAppointments.length > 0 && (
                <div className="appointment-grid">
                    {filteredAppointments.map(appointment => (
                        <AppointmentCard
                            key={appointment._id}
                            appointmentNo={appointment.appointmentNo}
                            doctorName={appointment.doctorId?.name || "Doctor"}
                            date={appointment.date}
                            timeSlot={appointment.timeSlot}
                            visitType={appointment.visitType}
                            status={appointment.status}
                            fee={appointment.fee}
                            onCancel={cancelAppointment}
                        />
                    ))}
                </div>
            )}

            {!loading && !error && filteredAppointments.length === 0 && (
                <div className="empty-state">
                    <h3>No appointments found</h3>
                    <p>Try changing the filters or book a new appointment.</p>
                </div>
            )}
        </main>
    );
}
