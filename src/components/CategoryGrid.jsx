import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "All",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=60",
  },
  {
    name: "Snacks",
    image:
      "https://images.unsplash.com/photo-1621691544764-4a7d5cc23276?auto=format&fit=crop&w=900&q=60", // samosas / small chops vibe
  },
  {
    name: "Soups",
    image:
      "https://images.unsplash.com/photo-1626808642875-0aa545482dfb?auto=format&fit=crop&w=900&q=60", // egusi / oha / efo riro
  },
  {
    name: "Stews",
    image:
      "https://images.unsplash.com/photo-1645111105918-cabfdfbd44b8?auto=format&fit=crop&w=900&q=60", // tomato stew
  },
  {
    name: "Rice",
    image:
      "https://images.unsplash.com/photo-1627308595187-4c7f9a1d6d8a?auto=format&fit=crop&w=900&q=60", // smoky jollof rice
  },
  {
    name: "Accompaniments",
    image:
      "https://images.unsplash.com/photo-1590080875832-17e6edee7078?auto=format&fit=crop&w=900&q=60", // dodo / plantain
  },
];

const CategoryGrid = () => {
  return (
    <section className="py-24 bg-white dark:bg-black text-center">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold mb-12 text-gray-900 dark:text-gray-100"
        style={{ fontFamily: "Amatic SC, cursive" }}
      >
        Discover By Categories 🍲
      </motion.h2>

      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {categories.map((cat, index) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative overflow-hidden rounded-2xl shadow-lg cursor-pointer group"
          >
            <Link to={`/menu/category/${cat.name.toLowerCase()}`}>
              {/* Background image */}
              <div
                className="h-72 bg-center bg-cover transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url(${cat.image})`,
                }}
              ></div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all"></div>

              {/* Text Overlay */}
              <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
                <motion.h3
                  whileHover={{ scale: 1.1 }}
                  className="text-3xl font-semibold tracking-wide drop-shadow-lg"
                  style={{ fontFamily: "Amatic SC, cursive" }}
                >
                  {cat.name}
                </motion.h3>
                <div className="mt-2 w-16 h-1 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition"></div>
              </div>

              {/* Glow border */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-orange-500 transition duration-300"></div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
