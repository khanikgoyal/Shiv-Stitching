import React from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#5a2e15] text-[#fdf7f2] px-8 py-10 mt-16"
    >
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3 items-center">
        
        {/* Brand Info */}
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold tracking-wide">
            Shiv Stitching <span className="text-[#f0c9a7]">House</span>
          </h3>
          <p className="mt-2 text-sm text-[#f0e0d2]">
            Aesthetic handmade bags crafted with love, tradition, and creativity.
          </p>
        </div>

        {/* Social Media */}
        <div className="flex justify-center gap-5">
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="bg-green-500 p-3 rounded-full hover:scale-110 transition"
            aria-label="WhatsApp"
          >
            <FaWhatsapp size={20} />
          </a>

          <a
            href="#"
            className="bg-[#E4405F] p-3 rounded-full hover:scale-110 transition"
            aria-label="Instagram"
          >
            <FaInstagram size={20} />
          </a>

          <a
            href="#"
            className="bg-[#1877F2] p-3 rounded-full hover:scale-110 transition"
            aria-label="Facebook"
          >
            <FaFacebookF size={18} />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right text-sm text-[#f0e0d2]">
          <p>© 2026 Shiv Stitching House</p>
          <p className="mt-1">
            Handcrafted with <span className="text-red-400">❤️</span> | Order via WhatsApp
          </p>
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="mt-8 border-t border-[#7a3e1d] pt-4 text-center text-xs text-[#e6d3c2]">
        Made with care for handmade lovers ✨
      </div>
    </footer>
  );
}
