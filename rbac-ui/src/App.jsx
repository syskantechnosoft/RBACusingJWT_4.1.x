import "./App.css";

import {
  BrowserRouter,
  Navigate,
  Route,
  Routes
} from "react-router-dom";

import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={
            <Navigate to="/login" replace />
          } />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={
            <Register />} />

          {/* USER and ADMIN can access this route. */}
          <Route element={
            <ProtectedRoute
              allowedRoles={["USER", "ADMIN"]}
            />
          }
          > < Route
              path="/user"
              element={
                <UserDashboard />
              } />
          </Route
          >

          {/* Only ADMIN can access this route. */}
          < Route element
            ={
              < ProtectedRoute allowedRoles
                ={["ADMIN"]} />
            }>
            <Route
              path="/admin
                          "
              element={<AdminDashboard />} />
          </Route >

          < Route
            path="/unauthorized"
            element={<h2>403 - Access Denied</h2>}
          />

          <Route
            path="*"
            element={<h2>404 - Page Not Found</h2>}
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;