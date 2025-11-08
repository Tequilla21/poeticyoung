import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import PoeticGang from "./pages/PoeticGang";
import ClipsPage from "./pages/ClipsPage";  // ✅
import About from "./pages/About";          // ✅
import Support from "./pages/Support";      // ✅
import AdminDashboard from "./pages/AdminDashboard"; // ✅
import Login from "./pages/Login";          // ✅ temp screen

import Navbar from "./components/Navbar";
import "./index.css";

function Layout() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/poeticgang" element={<PoeticGang />} />
        <Route path="/clips" element={<ClipsPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/support" element={<Support />} />

        {/* 🔐 admin only */}
        <Route path="/admin" element={<AdminDashboard />} />

        {/* temp login UI */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Layout />
  </BrowserRouter>
);
