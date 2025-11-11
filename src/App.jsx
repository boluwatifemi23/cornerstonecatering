// import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { fetchMe } from "./features/auth/authSlice";

// Components
import LandingHero from "./components/landing/LandingHero";
import FloatingFood from "./components/landing/FloatingFood";
import AnimatedBackground from "./components/landing/AnimatedBackground";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Styles
import "./index.css";
import "./components/landing/landing.css";
import LoginPage from "./pages/LoginPage";

const LandingPage = () => {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        background: "#1b1b1b",
      }}
    >
      <AnimatedBackground />
      <FloatingFood />
      <div
        style={{
          position: "relative",
          zIndex: 5,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
      >
        <LandingHero />
      </div>
    </div>
  );
};

function App() {
  // const dispatch = useDispatch();

  // // Auto-login via cookie on app load
  // useEffect(() => {
  //   dispatch(fetchMe());
  // }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/menu" element={<Menu />} />
        <Route
          path="/app/home"
          element={
            // <ProtectedRoute>
              <Home />
            // </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
