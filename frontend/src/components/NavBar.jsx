import { Link, useNavigate } from "react-router-dom";
import { Heart, CalendarDays, LogOut, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="navbar">
            <Link to="/" className="brand">
                <span className="brand-icon"><Heart size={21} /></span>
                MediSlot
            </Link>

            <nav>
                <Link to="/">Find Doctors</Link>
                {user && <Link to="/appointments">My Appointments</Link>}
            </nav>

            <div className="nav-actions">
                {user ? (
                    <>
                        <span className="user-label">
                            <UserRound size={17} /> {user.name}
                        </span>
                        <button className="outline-btn" onClick={handleLogout}>
                            <LogOut size={16} /> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="login-link">Login</Link>
                        <Link to="/register" className="primary-btn">Get Started</Link>
                    </>
                )}
            </div>
        </header>
    );
}