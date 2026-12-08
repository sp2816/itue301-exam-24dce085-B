
import { Link, useNavigate } from "react-router-dom";
import { Heart, CalendarDays, LogOut, UserRound, Stethoscope, ShieldCheck } from "lucide-react";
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
            <Link to={token ? "/home" : "/"} className="brand">
                <span className="brand-icon"><Heart size={21} /></span>
                MediSlot
            </Link>

            <nav>
                {token && role === "patient" && (
                    <>
                        <Link to="/book">Book Appointment</Link>
                        <Link to="/my-appointments">My Appointments</Link>
                    </>
                )}

                {token && role === "doctor" && (
                    <Link to="/doctor"><Stethoscope size={16} /> Doctor Panel</Link>
                )}

                {token && role === "admin" && (
                    <Link to="/admin"><ShieldCheck size={16} /> Admin Dashboard</Link>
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
                    <Link to="/" className="login-link">Login</Link>
                )}
            </div>
        </header>
    );
}
