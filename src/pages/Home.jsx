// import React from "react";
// import HeroSection from "../components/home/HeroSection";

// const Home = () => {
//   return (
//     <div>
//       <HeroSection />
//       {/* Later we’ll add FeaturedDishes, HowItWorks, etc. */}
//     </div>
//   );
// };

// export default Home;

import React from "react";
import HeroSection from "../components/HeroSection";
import SearchFood from "../components/SearchFood";
import CategoryGrid from "../components/CategoryGrid";
import AboutUs from "../components/AboutUs";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="font-sans bg-white dark:bg-black text-gray-900 dark:text-gray-100">
      {/* Hero with video background */}
      <HeroSection />

      {/* Search Section */}
      <SearchFood />

      {/* Category Cards */}
      <CategoryGrid />

      {/* About Section */}
      <AboutUs />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;

