import { Link } from "react-router-dom";
import { UserRound, IndianRupee, ArrowRight, CheckCircle } from "lucide-react";

export default function DoctorCard({ doctor }) {
    return (
        <article className="doctor-card">
            <div className="doctor-avatar">
                <UserRound size={34} />
            </div>

            <div className="doctor-info">
                <span className="specialty">{doctor.specialization}</span>
                <h3>{doctor.name}</h3>
                <p className="availability">
                    <CheckCircle size={15} />
                    {doctor.isAvailable ? "Available" : "Unavailable"}
                </p>
            </div>

            <div className="doctor-bottom">
                <span className="fee">
                    <IndianRupee size={16} />
                    {doctor.consultationFee}
                </span>

                {doctor.isAvailable ? (
                    <Link to={`/book/${doctor._id}`} className="book-btn">
                        Book <ArrowRight size={15} />
                    </Link>
                ) : (
                    <button className="book-btn" disabled>Unavailable</button>
                )}
            </div>
        </article>
    );
}