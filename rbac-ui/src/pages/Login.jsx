import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../auth/AuthContext";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const role = await login(email, password);

            navigate(role === "ADMIN" ? "/admin" : "/user",
                { replace: true });
        }
        catch (err) {
            setError(
                err.response?.status === 401
                    ? "Invalid email or password."
                    : "Login failed. Please try again.");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-card">
            <h2>Login</h2>

            {error && <p className="error">{error}</p>
            }

            <form onSubmit={handleSubmit}>< input
                type="email"
                placeholder="Email"
                value={email} onChange={(e) => setEmail(e.target.value)} required />

                < input
                    type="password"
                    placeholder="Password"
                    value={password} onChange={(e) => setPassword(e.target.value)} required />

                <button disabled={loading}>{
                    loading ? "Logging in..."
                        : "Login"}</button>
            </form>

            <p>New user
                ? <Link to="/register">Register</Link>
            </p></div>
    );
}

export default Login;