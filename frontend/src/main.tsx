import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Route, Routes} from "react-router-dom";
// import Login from './pages/Login.tsx'
// import MainLayout from "./layouts/MainLayout.tsx";
// import Dashboard from "./pages/Dashbord.tsx";
// import UsersPage from "./pages/UsersPage.tsx";
// import UserDetailsPage from "./pages/UserDetailsPage.tsx";
// import ItemsPage from "./pages/ItemsPage.tsx";
import {TestPage} from "./pages/TestPage.tsx";
import "./styles/index.css"
import LoginPage from "./pages/LoginPage.tsx";


createRoot(document.getElementById('root')!).render(
    <StrictMode>
            <BrowserRouter>
                <Routes>
                    <Route path="/test" element={<TestPage/>}/>
                    <Route path="/login" element={<LoginPage onSubmit={()=>null}/>} />
                </Routes>
            </BrowserRouter>
    </StrictMode>
)
