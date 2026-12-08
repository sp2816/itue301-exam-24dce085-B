
import { useEffect, useState } from "react";
import { ShieldCheck, Stethoscope, Users } from "lucide-react";
import { apiRequest } from "../api";

export default function AdminPanel() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        apiRequest("/doctors")
            .then(data => setDoctors(data.doctors || []))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const availableDoctors = doctors.filter(doctor => doctor.isAvailable).length;

    return (
        <main className="page-container">
            <section className="section-heading">
                <div>
                    <span className="eyebrow">ADMINISTRATION</span>
                    <h2>Admin Dashboard</h2>
                    <p>Overview of MediSlot clinic resources.</p>
                </div>
                <ShieldCheck size={42} />
            </section>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
                <div className="page-loading">Loading dashboard...</div>
            ) : (
                <>
                    <div className="doctor-grid admin-stat-grid">
                        <article className="doctor-card">
                            <Stethoscope size={28} />
                            <h3>{doctors.length}</h3>
                            <p>Total doctors</p>
                        </article>

                        <article className="doctor-card">
                            <Users size={28} />
                            <h3>{availableDoctors}</h3>
                            <p>Available doctors</p>
                        </article>

                        <article className="doctor-card">
                            <ShieldCheck size={28} />
                            <h3>{doctors.length - availableDoctors}</h3>
                            <p>Unavailable doctors</p>
                        </article>
                    </div>

                    <section className="section-heading">
                        <div>
                            <h2>Doctor directory</h2>
                            <p>Current clinic doctor availability.</p>
                        </div>
                    </section>

                    <div className="doctor-grid">
                        {doctors.map(doctor => (
                            <article className="doctor-card" key={doctor._id}>
                                <span className="specialty">{doctor.specialization}</span>
                                <h3>{doctor.name}</h3>
                                <p>Consultation fee: ₹{doctor.consultationFee}</p>
                                <span className={`status ${doctor.isAvailable ? "status-completed" : "status-cancelled"}`}>
                                    {doctor.isAvailable ? "Available" : "Unavailable"}
                                </span>
                            </article>
                        ))}
                    </div>
                </>
            )}
        </main>
    );
}
