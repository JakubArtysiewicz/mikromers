import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {TestPage} from "./pages/TestPage.tsx";
import "./styles/index.css"
import {LoginPage} from "./pages/LoginPage.tsx";
import UserDetailsPage from "./pages/UserDetailsPage.tsx";
import MainItemsPage from "./pages/MainItemsPage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
            <BrowserRouter>
                <Routes>
                    <Route path="/items" element={<MainItemsPage />} />
                    <Route path="/test" element={<TestPage/>}/>
                    <Route path="/login" element={<LoginPage/>} />
                    <Route path="/users/:id" element={<UserDetailsPage />} />
                    <Route path="*" element={<NotFoundPage />}/>
                </Routes>
            </BrowserRouter>
    </StrictMode>
)
