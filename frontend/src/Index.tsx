import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import './styles/index.css'
import Login from './pages/Login.tsx'
import Main from './main.tsx'
import MainLayout from "./layouts/MainLayout.tsx";
import Dashboard from "./pages/Dashbord.tsx";
import Users from "./pages/Users.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>

                <Route path="/trolololo" element={<MainLayout />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="users" element={<Users />} />
                </Route>

                <Route path="/login" element={<Login />} />
                <Route path="/main" element={<Main />} />
                <Route path="/" element={<Navigate to="/main" replace />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>
)
