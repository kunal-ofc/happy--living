import React from 'react'
import Searchbar from './Searchbar'

const Hero = () => {

    // const primary = "#58a0c8";

  return (
       <div className="w-full mt-24 bg-white flex flex-col lg:flex-row items-center justify-between px-6 lg:px-20 py-10">
      {/* LEFT SIDE CONTENT */}
      <div className="flex flex-col mb-10 ml-10 space-y-6 w-full lg:w-6/12 ">
        <h1 className="text-3xl tracking-[0.4px] lg:text-[2.5rem] -mt-5 font-bold text-black ">
          Living At India's Leading Premium
        </h1>
        <h2 style={{color:"var(--primary)"}} className="text-3xl tracking-[0.3px] lg:text-[2.5rem] -mt-6 font-bold ">
          Co-living Space - Happy Living
        </h2>

        {/* SEARCH BAR */}
        {/* <div className="flex items-center space-x-4 mt-6">
          <div className="flex border border-gray-300 rounded-4xl overflow-hidden w-full">
            <select className="px-4 py-3 outline-none text-gray-600 border-r rounded-4xl border-gray-300 bg-white">
              <option>Looking for...</option>
              <option>Single Room</option>
              <option>Double Sharing</option>
              <option>Co-Living PG</option>
            </select>
            <select className="px-4 py-3 outline-none text-gray-600 bg-white">
              <option>Select city</option>
              <option>Mumbai</option>
              <option>Pune</option>
              <option>Bangalore</option>
            </select>
            <button className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-3">
              🔍
            </button>
          </div>
        </div> */}
        <Searchbar/>

        {/* CALL BACK BUTTON */}
        <button className="bg-[#5dade2] hover:bg-[#5ea4ca] text-white font-semibold py-4 px-6 -my-2 rounded-full w-fit">
          Request a Call Back
        </button>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className=" mr-8 lg:-mt-[6.3rem] w-[20.1rem] ">
        <img
          src="https://www.happy-living.co.in/assets/img/heroimg-1.png"
          alt="Co-living apartment"
          className="rounded-[20px] shadow-lg w-full"
        />
      </div>
    </div>
  )
}

export default Hero
