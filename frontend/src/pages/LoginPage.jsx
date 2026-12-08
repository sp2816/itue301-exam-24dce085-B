
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Mail, LockKeyhole } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await login(email, password);
            const role = data.user.role;

            if (role === "doctor") {
                navigate("/doctor", { replace: true });
            } else if (role === "admin") {
                navigate("/admin", { replace: true });
            } else {
                navigate("/book", { replace: true });
            }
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
                <h1>Welcome back</h1>
                <p>Sign in to manage your healthcare appointments.</p>

                {error && <div className="error-message">{error}</div>}

                <label>Email address</label>
                <div className="input-wrap">
                    <Mail size={18} />
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                    />
                </div>

                <label>Password</label>
                <div className="input-wrap">
                    <LockKeyhole size={18} />
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                    />
                </div>

                <button className="submit-btn" disabled={loading}>
                    {loading ? "Signing in..." : "Sign In"}
                </button>

                <p className="auth-switch">
                    Don't have an account? <Link to="/register">Create one</Link>
                </p>
            </form>
        </main>
    );
}
