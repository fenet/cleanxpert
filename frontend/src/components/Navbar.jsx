import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"; // place your logo in frontend/src/assets/

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md p-4 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-2">
        <img src={logo} alt="S.V.cleanXpert" className="h-24 md:h-36 w-auto" />
        <span className="text-xl font-bold text-[#111111]">
          S.V.clean<span className="text-[#E2A9F1]">Xpert</span>
        </span>
      </Link>

      {/* Nav Links */}
      <div className="space-x-6">
        <Link to="/" className="text-gray-700 hover:text-[#E2A9F1]">
          Home
        </Link>
        <Link to="/search/order" className="text-gray-700 hover:text-[#E2A9F1]">
          Book
        </Link>
        <Link to="/about" className="text-gray-700 hover:text-[#E2A9F1]">
          About
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

