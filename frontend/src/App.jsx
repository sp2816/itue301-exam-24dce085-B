
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./context/AuthContext";
import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";

const DoctorPanel = lazy(() => import("./pages/DoctorPanel"));
const AdminPanel = lazy(() => import("./pages/AdminPanel"));

function RoleHome() {
    const { token, role } = useAuth();

    if (!token) return <Navigate to="/" replace />;
    if (role === "doctor") return <Navigate to="/doctor" replace />;
    if (role === "admin") return <Navigate to="/admin" replace />;

    return <Navigate to="/book" replace />;
}

function AppRoutes() {
    return (
        <>
            <NavBar />

            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route
                    path="/book"
                    element={
                        <ProtectedRoute allowedRoles={["patient"]}>
                            <BookAppointmentPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-appointments"
                    element={
                        <ProtectedRoute allowedRoles={["patient"]}>
                            <MyAppointmentsPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/doctor"
                    element={
                        <ProtectedRoute allowedRoles={["doctor"]}>
                            <Suspense fallback={<div className="page-loading">Loading doctor tools…</div>}>
                                <DoctorPanel />
                            </Suspense>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                            <Suspense fallback={<div className="page-loading">Loading admin dashboard…</div>}>
                                <AdminPanel />
                            </Suspense>
                        </ProtectedRoute>
                    }
                />

                <Route path="/home" element={<RoleHome />} />
                <Route path="*" element={<RoleHome />} />
            </Routes>
        </>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    );
}
