import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axiosClient";
import { useAuth } from "../auth/AuthContext";

function AdminDashboard() {
    const [message, setMessage] = useState("Loading...");
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        api.get("/admin/dashboard")
            .then((response) => {
                setMessage(response.data.message);
            })
            .catch((error) => {
                if (error.response?.status === 403) {
                    setMessage("Access denied.");
                }
                else if (error.response?.status === 401) {
                    setMessage(
                        "Session expired. Please log in again.");
                }
                else {
                    setMessage(
                        "Unable to load admin dashboard.");
                }
            });
    }, []);

    return (
        <div className="dashboard">
            <h2>Admin Dashboard</h2>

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

export default AdminDashboard;