// src/config/RoutesConfig.jsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import UserForm from '../pages/UserForm';
import LoginForm from '../pages/LoginForm';
import { isAuthenticated } from '../utils/auth';

function ProtectedRoute({ children }) {
    if (!isAuthenticated()) return <Navigate to="/login" replace />;
    return children;
}

export default function RoutesConfig({ children }) {
    return (
        <Router>
            {children}
            <div style={{ padding: 20 }}>
                <Routes>
                    <Route path="/login" element={<LoginForm />} />

                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/userForm"
                        element={
                            <ProtectedRoute>
                                <UserForm />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/userForm/:id"
                        element={
                            <ProtectedRoute>
                                <UserForm />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="*" element={<Navigate to={isAuthenticated() ? "/" : "/login"} replace />} />
                </Routes>
            </div>
        </Router>
    );
}
