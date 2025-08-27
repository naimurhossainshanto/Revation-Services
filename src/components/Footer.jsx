import React from "react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 h-auto w-screen px-2 lg:px-0">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Useful Links */}
        <div>
          <h2 className="text-xl font-bold mb-4">Useful Links</h2>
          <ul className="space-y-2">
            <li><NavLink to="/about" className="hover:text-yellow-500">About Us</NavLink></li>
            <li><NavLink to="/services" className="hover:text-yellow-500">Services</NavLink></li>
            <li><NavLink to="/resources" className="hover:text-yellow-500">Resources</NavLink></li>
            <li><NavLink  className="hover:text-yellow-500">Dhaka Bangladesh</NavLink></li>
            <li><NavLink className="hover:text-yellow-500">Leave A Review</NavLink></li>
          </ul>
        </div>

        {/* Office Hours */}
        <div>
          <h2 className="text-xl font-bold mb-4">Office Hours</h2>
          <p>Monday – Friday: 8:00-5:00</p>
          <p>Saturday: 9:00-4:00</p>
          <p>Sunday: Closed</p>
        </div>

        {/* Head Office */}
        <div>
          <h2 className="text-xl font-bold mb-4">Head Office</h2>
          <p>111 000 111 000</p>
          <p> Gulshan 2.</p>
          <p>Dhaka</p>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
        <p>Copyright ©2025 Dev Roofing & Construction, All Rights Reserved.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <NavLink to="/privacy-policy" className="hover:text-white">Privacy Policy</NavLink>
          <NavLink to="/terms-of-use" className="hover:text-white">Terms of Use</NavLink>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
