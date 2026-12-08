
import { CalendarDays, Clock3, MapPin, Video, XCircle } from "lucide-react";

const statusColors = {
    booked: "#2563eb",
    "checked-in": "#0d9488",
    "in-consultation": "#ea580c",
    completed: "#16a34a",
    cancelled: "#6b7280"
};

export default function AppointmentCard({
    appointmentNo,
    doctorName,
    date,
    timeSlot,
    visitType,
    status,
    fee,
    onCancel
}) {
    const formattedDate = date
        ? new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            timeZone: "UTC"
        })
        : "";

    return (
        <article className="appointment-card">
            <div className="appointment-top">
                <div>
                    <span className="appointment-number">{appointmentNo}</span>
                    <h3>{doctorName}</h3>
                </div>

                <span
                    className="status-badge"
                    style={{ backgroundColor: statusColors[status] || "#6b7280" }}
                >
                    {status}
                </span>
            </div>

            <div className="appointment-details">
                <span><CalendarDays size={16} /> {formattedDate}</span>
                <span><Clock3 size={16} /> {timeSlot}</span>
                <span>
                    {visitType === "video" ? <Video size={16} /> : <MapPin size={16} />}
                    {visitType}
                </span>
                {visitType === "video" && <span className="video-tag">VIDEO</span>}
            </div>

            <div className="appointment-footer">
                <strong>₹{fee}</strong>

                {status === "booked" && (
                    <button
                        className="cancel-btn"
                        onClick={() => onCancel(appointmentNo)}
                    >
                        <XCircle size={16} /> Cancel
                    </button>
                )}
            </div>
        </article>
    );
}
