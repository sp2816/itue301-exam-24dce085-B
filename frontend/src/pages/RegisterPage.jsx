import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, UserRound, Mail, Phone, LockKeyhole } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const updateField = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await register(form);
            navigate("/login");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <div className="auth-icon"><Heart size={27} /></div>
                <h1>Create your account</h1>
                <p>Join MediSlot and book your healthcare appointments.</p>

                {error && <div className="error-message">{error}</div>}

                <label>Full name</label>
                <div className="input-wrap">
                    <UserRound size={18} />
                    <input name="name" value={form.name} onChange={updateField} placeholder="Your name" required />
                </div>

                <label>Email address</label>
                <div className="input-wrap">
                    <Mail size={18} />
                    <input type="email" name="email" value={form.email} onChange={updateField} placeholder="you@example.com" required />
                </div>

                <label>Phone number</label>
                <div className="input-wrap">
                    <Phone size={18} />
                    <input name="phone" value={form.phone} onChange={updateField} placeholder="10-digit phone number" pattern="[0-9]{10}" required />
                </div>

                <label>Password</label>
                <div className="input-wrap">
                    <LockKeyhole size={18} />
                    <input type="password" name="password" value={form.password} onChange={updateField} placeholder="Create a password" minLength="6" required />
                </div>

                <button className="submit-btn" disabled={loading}>
                    {loading ? "Creating account..." : "Create Account"}
                </button>

                <p className="auth-switch">
                    Already registered? <Link to="/login">Sign in</Link>
                </p>
            </form>
        </main>
    );
}