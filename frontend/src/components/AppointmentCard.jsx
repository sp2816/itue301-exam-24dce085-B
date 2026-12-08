import { CalendarDays, Clock3, Video, MapPin, XCircle } from "lucide-react";

export default function AppointmentCard({ appointment, onCancel }) {
    const doctor = appointment.doctorId;

    return (
        <article className="appointment-card">
            <div className="appointment-top">
                <div>
                    <span className="appointment-number">
                        {appointment.appointmentNo}
                    </span>
                    <h3>{doctor?.name || "Doctor"}</h3>
                    <p>{doctor?.specialization || "Specialist"}</p>
                </div>

                <span className={`status status-${appointment.status}`}>
                    {appointment.status}
                </span>
            </div>

            <div className="appointment-details">
                <span><CalendarDays size={16} /> {new Date(appointment.date).toLocaleDateString()}</span>
                <span><Clock3 size={16} /> {appointment.timeSlot}</span>
                <span>
                    {appointment.visitType === "video" ? <Video size={16} /> : <MapPin size={16} />}
                    {appointment.visitType}
                </span>
            </div>

            <div className="appointment-footer">
                <strong>₹{appointment.fee}</strong>
                {!["completed", "cancelled"].includes(appointment.status) && (
                    <button className="cancel-btn" onClick={() => onCancel(appointment._id)}>
                        <XCircle size={16} /> Cancel
                    </button>
                )}
            </div>
        </article>
    );
}