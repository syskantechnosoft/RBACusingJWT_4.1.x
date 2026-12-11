import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axiosClient";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        try {
            await api.post("/auth/register",
                { name, email, password });

            navigate("/login");
        }
        catch (err) {
            setError(
                err.response?.status === 409
                    ? "Email is already registered."
                    : "Registration failed. Check your details.");
        }
    };

    return (
        <div className="auth-card">
            <h2>Register</h2>

            {error && <p className="error">{error}</p>
            }

            <form onSubmit={handleSubmit}>< input
                placeholder="Full Name"
                value={name} onChange={(e) => setName(e.target.value)} required />

                <input
                    type="email"
                    placeholder="Email"
                    value={email} onChange={(e) => setEmail(e.target.value)} required />

                <input
                    type="password"
                    placeholder="Password (minimum 8 characters)"
                    value={password} onChange={(e) => setPassword(e.target.value)} minLength
                    ={8} required />

                <button type="submit">Register</button>
            </form>

            <p>Already registered ? <Link to="/login">Login</Link>
            </p></div>
    );
}

export default Register;