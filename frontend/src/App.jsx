
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { AuthProvider } from "./context/AuthContext";
import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";

const DoctorPanel = lazy(() => import("./pages/DoctorPanel"));

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <NavBar />

                <Routes>
                    <Route path="/" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    <Route
                        path="/book"
                        element={
                            <ProtectedRoute>
                                <BookAppointmentPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/my-appointments"
                        element={
                            <ProtectedRoute>
                                <MyAppointmentsPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/doctor"
                        element={
                            <ProtectedRoute requiredRole="doctor">
                                <Suspense fallback={<div className="page-loading">Loading doctor tools…</div>}>
                                    <DoctorPanel />
                                </Suspense>
                            </ProtectedRoute>
                        }
                    />

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}
