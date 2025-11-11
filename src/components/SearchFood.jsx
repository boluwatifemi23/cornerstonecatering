import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

const SearchFood = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  // 🧠 Mock suggestions for now — will later fetch from backend
  const foods = [
    "Jollof Rice",
    "Egusi Soup",
    "Fried Rice",
    "Asun",
    "Ofada",
    "Peppered Chicken",
    "Efo Riro",
    "Bitterleaf Soup",
    "Nkwobi",
    "Goat Pepper Soup",
  ];

  useEffect(() => {
    if (!query) return setSuggestions([]);
    const results = foods.filter((food) =>
      food.toLowerCase().includes(query.toLowerCase())
    );
    setSuggestions(results.slice(0, 5));
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/menu?search=${query}`);
  };

  return (
    <section className="relative bg-gray-50 dark:bg-gray-900 py-20 text-center shadow-lg">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white"
        style={{ fontFamily: "Amatic SC, cursive" }}
      >
        Search for Delicious Nigerian Meals 🍽️
      </motion.h2>

      {/* 🧭 Search Bar */}
      <motion.form
        onSubmit={handleSearch}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="flex justify-center relative"
      >
        <div className="relative w-3/4 md:w-1/2">
          <input
            type="text"
            className="w-full px-6 py-4 rounded-full border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-4 focus:ring-orange-400 text-lg shadow-md"
            placeholder="Search food here..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-600 text-white rounded-full p-3 hover:bg-orange-500 transition"
          >
            <Search />
          </button>

          {/* 🧠 Auto-suggest dropdown */}
          {suggestions.length > 0 && (
            <ul className="absolute mt-2 w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 text-left z-10">
              {suggestions.map((food, index) => (
                <li
                  key={index}
                  className="px-4 py-2 cursor-pointer hover:bg-orange-100 dark:hover:bg-gray-700 transition"
                  onClick={() => navigate(`/menu?search=${food}`)}
                >
                  {food}
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.form>
    </section>
  );
};

export default SearchFood;
