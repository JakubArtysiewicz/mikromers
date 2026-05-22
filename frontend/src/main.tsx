import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {TestPage} from "./pages/TestPage.tsx";
import "./styles/index.css"
import {LoginPage} from "./pages/LoginPage.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
            <BrowserRouter>
                <Routes>
                    <Route path="/test" element={<TestPage/>}/>
                    <Route path="/login" element={<LoginPage/>} />
                </Routes>
            </BrowserRouter>
    </StrictMode>
)
