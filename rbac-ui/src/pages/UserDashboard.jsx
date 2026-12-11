import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axiosClient";
import { useAuth } from "../auth/AuthContext";

function UserDashboard() {
    const [message, setMessage] = useState("Loading...");
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        api.get("/user/dashboard")
            .then((response) => {
                setMessage(response.data.message);
            })
            .catch((error) => {
                setMessage(
                    error.response?.status === 401
                        ? "Session expired. Please log in again."
                        : "Unable to access the dashboard.");
            });
    }, []);

    return (
        <div className="dashboard">
            <h2>User Dashboard</h2>

            <p>Welcome, {user?.name}</p>
            <p>{message}</p>

            <button onClick={() => {
                logout();
                navigate("/login");
            }
            }>
                Logout
            </button>
        </div>
    );
}

export default UserDashboard;