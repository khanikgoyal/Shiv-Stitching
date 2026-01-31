import React, { useState } from "react";
import logo from "../assets/shiv_Stitching.png";
import { FaBars, FaTimes, FaWhatsapp } from "react-icons/fa";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#faf7f2]/90 backdrop-blur-md border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Shiv Stitching House"
            className="h-14 md:h-20 w-auto"
          />
          <div>
            <h1 className="text-lg md:text-2xl font-bold text-[#7a3e1d]">
              Shiv Stitching
            </h1>
            <p className="text-xs tracking-widest text-gray-500 uppercase">
              House
            </p>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-10 text-xl">
          <a href="#home" className="nav-link  hover:text-[#7a3e1d] transition-colors">Home</a>
          <a href="#products" className="nav-link  hover:text-[#7a3e1d] transition-colors">Products</a>
          <a href="#about" className="nav-link  hover:text-[#7a3e1d] transition-colors">About</a>
          <a href="#contact" className="nav-link  hover:text-[#7a3e1d] transition-colors">Contact</a>
        </nav>

        {/* DESKTOP WHATSAPP */}
        <a
          href={`https://wa.me/${import.meta.env.VITE_WHATSAPP}`}
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-green-600 transition"
        >
          Order on WhatsApp
        </a>

        {/* MOBILE TOGGLE */}
        <button
          className="md:hidden text-2xl text-[#7a3e1d]"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-[#faf7f2] px-6 py-6 space-y-5 border-t border-black/10">
          <a href="#home" onClick={() => setOpen(false)} className="mobile-link">
            Home
          </a>
          <a href="#products" onClick={() => setOpen(false)} className="mobile-link">
            Products
          </a>
          <a href="#about" onClick={() => setOpen(false)} className="mobile-link">
            About
          </a>
          <a href="#contact" onClick={() => setOpen(false)} className="mobile-link">
            Contact
          </a>

          <a
            href={`https://wa.me/${import.meta.env.VITE_WHATSAPP}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-full font-semibold"
          >
            <FaWhatsapp />
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}

export default Header;
