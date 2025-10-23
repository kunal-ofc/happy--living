import React, { useState } from 'react'
import { LuMenu } from "react-icons/lu";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
//      <header className="w-full bg-white shadow-sm">
//   <div className="max-w-[1400px] h-24 mx-auto flex items-center justify-between py-4 px-6">
//     {/* Logo */}
//     <a href="">
//       <img
//         src="https://www.happy-living.co.in/assets/img/Happy-Living-logo.svg"
//         alt="Website Logo"
//         className="lg:h-[3.6rem] sm:h-11 mb-1.5 w-auto lg:ml-6"
//       />
//     </a>

//     {/* Right Section */}
//     <div className="flex items-center space-x-[22px]">
//       {/* Email */}
//       <a href="">
//         <p className="hidden md:block text-gray-700 font-sans text-m">
//         booking@happy-living.co.in
//       </p>
//       </a>

//       {/* Link */}
//       <a
//         href="#"
//         className="hidden md:block  text-gray-600 hover:underline hover:text-[#58a0c8] text-sm font-semibold"
//       >
//         List Your Property
//       </a>

//       {/* Book Now Button */}
//       <button className="bg-[#58a0c8] hover:bg-[#3390c2] text-white px-4 py-[0.6rem] rounded-full font-bold text-sm transition">
//         Book Now
//       </button>

//       {/* Menu Icon with SVG Image */}
//       <button className=" hover:text-[#58a0c8] text-2xl p-2 mr-10 rounded">
//         <LuMenu />
//       </button>
//     </div>
//   </div>
// </header>

      <header className="w-full bg-white z-50 top-0 fixed  shadow-sm ">
        <div className="max-w-[1400px] h-24 mx-auto flex items-center justify-between py-4 px-6">
          {/* Logo */}
          <a href="">
            <img
              src="https://www.happy-living.co.in/assets/img/Happy-Living-logo.svg"
              alt="Website Logo"
              className="lg:h-[3.5rem] sm:h-11 mb-2 w-auto lg:ml-[1.8rem]"
            />
          </a>

          {/* Right Section */}
          <div className="flex items-center pb-1 space-x-[23px]">
            {/* Email */}
            <a href="">
              <p className="hidden md:block  text-gray-800  text-l">
                booking@happy-living.co.in
              </p>
            </a>

            {/* Link */}
            <a
              href="#"
              className="hidden md:block text-gray-600 hover:underline hover:text-[#58a0c8] text-sm font-semibold"
            >
              List Your Property
            </a>

            {/* Book Now Button */}
            <button className="bg-[#58a0c8] hover:bg-[#3390c2] text-white px-4 py-[0.6rem] rounded-full font-bold text-sm transition">
              Book Now
            </button>

            {/* Menu Icon */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="hover:text-[#58a0c8] text-[1.4rem] p-2 mr-10 rounded"
            >
              <LuMenu />
            </button>
          </div>
        </div>

        {/* Dropdown Menu */}
        {menuOpen && (
          <div className="absolute right-32 top-[4.2rem] border border-gray-200 bg-white shadow-lg rounded-md  h-[12rem] w-[12.8rem]">
            <ul className="flex flex-col items-center py-3 gap-2">
              <li>
                <a
                  href="#about"
                  className="block font-bold px-12 py-3 border rounded-[4px] hover:text-white hover:bg-[#58a0c8] text-[#58a0c8]"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="block font-bold px-[2.6rem] mt-[2px] py-3 border rounded-[4px] hover:text-white hover:bg-[#58a0c8] text-[#58a0c8]"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#property"
                  className="block font-bold px-[1.8rem] py-3 mt-[2px] border rounded-[4px] hover:text-white hover:bg-[#58a0c8] text-[#58a0c8]"
                >
                  Property Page
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>
  )
}

export default Navbar
