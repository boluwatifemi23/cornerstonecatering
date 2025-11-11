import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";

const HeroSection = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Toggle theme
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <header className="relative w-full h-screen overflow-hidden font-sans">
      {/* 🔥 BACKGROUND VIDEO — replace placeholder with your smoky Jollof clip */}
      {/*
        👉 HOW TO CHANGE VIDEO:
        1. Place your video in:  src/assets/jollof.mp4
        2. Replace the src below with:  "/assets/jollof.mp4"
      */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover brightness-75"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="https://videos.pexels.com/video-files/854362/854362-hd_1280_720_25fps.mp4" type="video/mp4" />
      </video>

      {/* 🔲 Overlay for readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* 🌙 Theme Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-6 right-6 p-2 bg-white/20 rounded-full backdrop-blur-md hover:bg-white/40 transition"
      >
        {darkMode ? <Sun className="text-yellow-300" /> : <Moon className="text-white" />}
      </button>

      {/* 📍 Navbar */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-10 py-6 text-white z-20">
        <h1 className="text-3xl font-bold tracking-wide" style={{ fontFamily: "Satisfy, cursive" }}>
          Cornerstone
        </h1>
        <div className="hidden md:flex gap-6 text-lg">
          <a href="#" className="hover:text-orange-400 transition">Home</a>
          <a href="#about" className="hover:text-orange-400 transition">About</a>
          <Link to="/menu" className="hover:text-orange-400 transition">Menu</Link>
        </div>
        <div className="hidden md:flex gap-4">
          <Link
            to="/auth/login"
            className="bg-orange-600 px-5 py-2 rounded-lg font-medium hover:bg-orange-500 transition"
          >
            Sign In
          </Link>
          <Link
            to="/auth/register"
            className="border border-white px-5 py-2 rounded-lg font-medium hover:bg-white hover:text-black transition"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* 🧠 HERO CONTENT */}
      <div className="relative z-10 flex flex-col justify-center items-center text-center text-white h-full px-4">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl font-bold mb-4"
          style={{ fontFamily: "Indie Flower, cursive" }}
        >
          Cornerstone Catering
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-2xl md:text-3xl font-light mb-8"
        >
          Authentic Nigerian Delicacies, Served Fresh & Hot 🔥
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link
            to="/menu"
            className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition"
          >
            🍴 Order Now
          </Link>
          <Link
            to="/auth/login"
            className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-3 rounded-full text-lg font-semibold transition"
          >
            🔑 Sign In
          </Link>
          <Link
            to="/auth/register"
            className="border-2 border-orange-500 bg-white text-black hover:bg-orange-100 px-8 py-3 rounded-full text-lg font-semibold transition"
          >
            📝 Register
          </Link>
        </motion.div>
      </div>
    </header>
  );
};

export default HeroSection;
