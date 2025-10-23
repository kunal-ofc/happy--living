import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaTimes } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#58a0c8] h-[53vh] text-white py-[39px]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          {/* Logo and tagline */}
          <div className="ml-9 mb-8 md:mb-0">
            <img
              src="https://www.happy-living.co.in/assets/img/HL-logo-footer.svg"
              alt="Happy Living Logo"
              className="w-44 mb-2"
            />
            
          </div>

          {/* Social icons */}
          <div className="flex space-x-4 text-white text-lg mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-200">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-gray-200">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-gray-200">
              <FaYoutube />
            </a>
            <a href="#" className="hover:text-gray-200">
              <FaLinkedinIn />
            </a>
            <a href="#" className="hover:text-gray-200">
              <FaTimes />
            </a>
          </div>
        </div>

        {/* Middle Section */}
        <div className="flex flex-row gap-30 mt-5 text-[12px] ml-56">
          <div>
            <h3 className="font-semibold mb-2">Navigations</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">About Us</a></li>
              <li><a href="#" className="hover:underline">FAQs</a></li>
              <li><a href="#" className="hover:underline">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Locations</h3>
            <ul className="space-y-1">
              <li>Pune</li>
              <li>Noida</li>
              <li>Gurugram</li>
              <li>Mumbai</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Our Policy</h3>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              <li><a href="#" className="hover:underline">Terms and Conditions</a></li>
              <li><a href="#" className="hover:underline">Our Policies</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Get in touch</h3>
            <p>ABC Tower 4, Noida sector 135, pincode 201304</p>
            <p className="mt-2">+91 8512017778</p>
            <p className="mt-1">+91 7065000342</p>
          </div>
        </div>

        {/* Bottom Line */}
        <div className=" mt-16 pt-4 text-center text-[12px] -tracking-tight">
          © 2025 Happy Living · <a href="#" className="hover:underline">Privacy</a> ·{" "}
          <a href="#" className="hover:underline">Terms</a> ·{" "}
          <a href="#" className="hover:underline">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
