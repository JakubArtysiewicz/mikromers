import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import './styles/index.css'
import Login from './pages/Login.tsx'
import MainLayout from "./layouts/MainLayout.tsx";
import Dashboard from "./pages/Dashbord.tsx";
import Users from "./pages/Users.tsx";
import UserDetails from "./pages/UserDetails.tsx";
import {AuthProvider} from "./context/AuthContext.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/main" element={<MainLayout />}>
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="users" element={<Users />} />
                        <Route path="users/:id" element={<UserDetails />} />
                    </Route>
                    <Route path="/login" element={<Login />} />
                    <Route path="/" element={<Navigate to="/main" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    </StrictMode>
)
