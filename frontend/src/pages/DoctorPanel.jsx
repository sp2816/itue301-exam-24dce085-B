
import { Stethoscope } from "lucide-react";

export default function DoctorPanel() {
    return (
        <main className="page-container">
            <section className="section-heading">
                <div>
                    <span className="eyebrow">MEDISLOT DOCTOR PORTAL</span>
                    <h2><Stethoscope size={27} /> Doctor Panel</h2>
                    <p>Manage patient visits and appointment statuses.</p>
                </div>
            </section>

            <div className="empty-state">
                <Stethoscope size={42} />
                <h3>Doctor tools</h3>
                <p>Appointment status management will appear here.</p>
            </div>
        </main>
    );
}
