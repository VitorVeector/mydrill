import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Splash from "./pages/splash";
import Home from "./pages/home";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Splash />} />
                <Route path="/home" element={<Home />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}