import React, { useState } from 'react'

const Searchbar = () => {

    const [searchQuery, setSearchQuery] = useState('Looking for...');
  const [selectedCity, setSelectedCity] = useState('Select city');

  const handleSearch = () => {
    console.log(`Searching for "${searchQuery}" in "${selectedCity}"`);
  };

  return (
    <div className=" bg-white flex items-start  justify-center p-4">
      {/* Search Bar Container */}
      <div 
        className="flex items-center -ml-48 max-h-12 mt-8 lg:w-full max-w-[31rem] bg-white p-2 sm:p-1 rounded-full border border-gray-200 shadow-md transition-all duration-300 hover:shadow-xl"
      >
        
        {/* Left Dropdown: Looking For */}
        <div className="flex-1 min-w-0 pr-2 sm:px-4 flex items-center relative">
          <select
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-2.5 px-3 text-base text-gray-600 font-[20px] bg-transparent appearance-none outline-none cursor-pointer"
          >
            <option disabled value="Looking for...">Looking for...</option>
            <option value="Hotels">Hotels</option>
            <option value="Restaurants">Restaurants</option>
            <option value="Activities">Activities</option>
          </select>
          {/* Custom Dropdown Arrow */}
          <div className="absolute right-0 sm:right-4 pointer-events-none">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </div>
        </div>

        {/* Separator */}
        <div className="hidden sm:block h-8 w-px bg-gray-300 mx-1"></div>

        {/* Right Dropdown: Select City */}
        <div className="flex-1 min-w-0 px-2 sm:px-4 flex items-center relative">
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full py-2.5 px-3 text-base text-gray-600 font-[20px]  bg-transparent appearance-none outline-none cursor-pointer"
          >
            <option disabled value="Select city">Select city</option>
            <option value="New York">New York</option>
            <option value="London">London</option>
            <option value="Tokyo">Tokyo</option>
          </select>
          {/* Custom Dropdown Arrow */}
          <div className="absolute right-0 sm:right-4 pointer-events-none">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </div>
        </div>

        {/* Search Button (with inline SVG) */}
        <button
          onClick={handleSearch}
        //   style={{backgroundColor:"var(--primary"}}
          className=" bg-[#58a0c8] hover:bg-[#2e7ca6] text-white p-2.5 ml-1 rounded-full shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-sky-300 transition duration-150 ease-in-out flex items-center justify-center shrink-0"
          aria-label="Search"
        >
          {/* Search Icon moved here */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-5 h-5"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </div>
    </div>

  )
}

export default Searchbar
