import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <section
      id="about"
      className="relative py-24 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 overflow-hidden"
    >
      {/* Background pattern overlay */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/food.png')] bg-repeat"></div>

      <div className="relative z-10 container mx-auto px-6 md:px-16 text-center md:text-left flex flex-col md:flex-row items-center gap-12">
        {/* 🖼️ Image of Nigerian delicacy */}
        <motion.img
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          src="https://images.unsplash.com/photo-1627308595187-4c7f9a1d6d8a?auto=format&fit=crop&w=900&q=60"
          alt="Nigerian Jollof"
          className="rounded-3xl shadow-2xl w-full md:w-1/2 object-cover"
        />

        {/* ✨ Text Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="md:w-1/2"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "Amatic SC, cursive" }}
          >
            About Cornerstone Catering 🇳🇬🍴
          </h2>

          <p className="text-lg md:text-xl leading-relaxed mb-6">
            Born out of love for authentic Nigerian cuisine,{" "}
            <strong>Cornerstone Catering</strong> brings the warmth, spice, and
            community of Nigeria straight to your table in the United States.
            What started as a family kitchen filled with laughter and
            storytelling has grown into a bridge between cultures — delivering
            flavors that remind you of home and invite new friends to discover
            the rich traditions of West African food.
          </p>

          <p className="text-lg md:text-xl leading-relaxed mb-10">
            Every dish tells a story — from the smoky Jollof simmered to
            perfection, to the soul-soothing Egusi that comforts every heart.
            Our team, led by our passionate chef, believes food should not only
            feed you but connect you to where you come from.
          </p>

          {/* 🧑‍🍳 Meet the Chef Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="flex justify-center md:justify-start"
          >
            <Link
              to="/chef"
              className="relative inline-block px-8 py-4 text-lg font-semibold rounded-full overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-400 group-hover:from-orange-500 group-hover:to-orange-300 transition-all duration-300"></span>
              <span className="relative text-white drop-shadow-md">
                👨‍🍳 Meet the Chef
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
