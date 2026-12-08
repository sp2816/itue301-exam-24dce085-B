
import { Link, useNavigate } from "react-router-dom";
import { Heart, CalendarDays, LogOut, UserRound, Stethoscope } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
    const { user, role, token, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    return (
        <header className="navbar">
            <Link to="/" className="brand">
                <span className="brand-icon"><Heart size={21} /></span>
                MediSlot
            </Link>

            <nav>
                {token && <Link to="/book">Book Appointment</Link>}
                {token && <Link to="/my-appointments">My Appointments</Link>}
                {token && role === "doctor" && (
                    <Link to="/doctor"><Stethoscope size={16} /> Doctor Panel</Link>
                )}
            </nav>

            <div className="nav-actions">
                {token ? (
                    <>
                        <span className="user-label">
                            <UserRound size={17} /> {user?.name}
                        </span>
                        <button className="outline-btn" onClick={handleLogout}>
                            <LogOut size={16} /> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/" className="login-link">Login</Link>
                        <Link to="/register" className="primary-btn">Register</Link>
                    </>
                )}
            </div>
        </header>
    );
}
