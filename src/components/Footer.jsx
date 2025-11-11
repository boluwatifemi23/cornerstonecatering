import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";

const Footer = () => {
  return (
    <footer
      className="transition-all duration-500 bg-white dark:bg-black text-black dark:text-gray-100 border-t border-gray-200 dark:border-gray-800"
    >
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* 🥘 Brand */}
          <div className="text-center md:text-left">
            <h3
              className="text-4xl font-bold mb-3"
              style={{ fontFamily: "Satisfy, cursive" }}
            >
              Cornerstone Catering
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Bringing the heart of Nigerian cuisine to every table in the U.S.
              — where flavor, culture, and community come together beautifully.
            </p>
          </div>

          {/* 🔗 Quick Links */}
          <div className="text-center">
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Menu
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* 🌍 Contact + Social */}
          <div className="text-center md:text-right">
            <h4 className="text-xl font-semibold mb-4">Connect With Us</h4>
            <div className="flex justify-center md:justify-end gap-4 mb-6">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-3 rounded-full bg-orange-500 hover:bg-orange-400 transition transform hover:scale-105 shadow-md"
                >
                  <Icon className="text-white" size={20} />
                </a>
              ))}
            </div>
            <p className="flex items-center justify-center md:justify-end gap-2 text-gray-600 dark:text-gray-400">
              <Mail size={18} /> info@cornerstonecatering.com
            </p>
            <p className="flex items-center justify-center md:justify-end gap-2 text-gray-600 dark:text-gray-400">
              <Phone size={18} /> +1 (555) 234-5678
            </p>
          </div>
        </div>

        {/* 🧡 Divider */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <p>© {new Date().getFullYear()} Cornerstone Catering. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-orange-500 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-orange-500 transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
