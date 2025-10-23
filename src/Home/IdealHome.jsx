import React, { useState } from 'react'

const IdealHome = () => {
    const [openSection, setOpenSection] = useState("");

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? "" : section);
  };
  return (
     <div className="flex flex-col lg:flex-row items-center justify-center py-6 px-6 lg:px-20 bg-white">
      {/* Left Image */}
      <div className="w-[31.5rem] mt-16 lg:w-1/2 mb-8 lg:mb-0">
        <img
          src="https://www.happy-living.co.in/assets/img/FAQ-img.png" // replace with your own image path
          alt="Room"
          className="rounded-3xl shadow-lg w-[31.5rem] ml-[6px] h-[32rem] object-cover"
        />
      </div>

      {/* Right Content */}
      <div className="w-full lg:w-1/2 -ml-38 mt-16 lg:pl-12">
        <h2 className="text-4xl font-semibold text-gray-900 mb-4">
          Discover Your Ideal{" "}
          <span className="text-[#58a0c8] font-semibold">Home</span>
        </h2>
        <p className="text-gray-600 mb-10 leading-relaxed">
          Choose the perfect property among our diverse selection, tailored to
          fit every lifestyle and budget. Each of our spaces boasts modern
          amenities and is crafted for ultimate comfort, luxury, and
          convenience!
        </p>

        {/* Section Template */}
        {[
          {
            title: "Private Room",
            desc: "Step into a life of luxury and privacy. Our private rooms offer stylish designs, exclusive amenities, and a living experience that's a cut above the rest.",
          },
          {
            title: "Sharing Room",
            desc: "Embrace the pleasure of shared luxury in our Double shared rooms. These spaces are stylishly designed, fully furnished, and provide unparalleled comfort.",
          },
          {
            title: "Deluxe Room",
            desc: "Ideal for travellers and out-of-town guests seeking daily accommodation, our Deluxe Rooms offer exclusive access to premium amenities and facilities.",
          },
        ].map((item) => (
          <div key={item.title} className="border-b border-gray-300 py-4">
            <div
              onClick={() => toggleSection(item.title)}
              className="flex justify-between items-center cursor-pointer select-none"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <span 
                className={`text-[#58a0c8] text-2xl font-semibold transform transition-transform duration-300 ${
                  openSection === item.title ? "rotate-45" : "rotate-0"
                }`}
              >
                +
              </span>
            </div>

            {/* Animated Paragraph */}
            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${
                openSection === item.title
                  ? "max-h-40 opacity-100 mt-3"
                  : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-gray-600">{item.desc}</p>
            </div>
          </div>
        ))}

        <button className="mt-24 bg-[#5dade2]  text-white text-lg font-semibold py-3 px-10 rounded-full hover:bg-[#4a92b9]  transition">
          Learn More
        </button>
      </div>
    </div>
  )
}

export default IdealHome
