import React, { useRef } from "react";
import { FaArrowLeft, FaArrowRight, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Rahul Yadav",
    text: "I am really very happy that I am living in Happy Living. All the management staff of this building is really very good-natured and the rooms are excellent.",
  },
  {
    name: "Pawan Verma",
    text: "Living at Happy Living has been a joyous experience! The luxurious furnishings and thoughtful amenities make it feel like a home away from home.",
  },
  {
    name: "Ayush Grover",
    text: "Surely the best P.G in Noida. Worth the prices they offer! From Fully Automatic Washing Machines, Personal Refrigerator on every room, a common kitchen at the ground floor, and Friendly, Kind, & Polite Staff.",
  },
  {
    name: "Ayush Grover",
    text: "Surely the best P.G in Noida. Worth the prices they offer! From Fully Automatic Washing Machines, Personal Refrigerator on every room, a common kitchen at the ground floor, and Friendly, Kind, & Polite Staff.",
  },
  {
    name: "Ayush Grover",
    text: "Surely the best P.G in Noida. Worth the prices they offer! From Fully Automatic Washing Machines, Personal Refrigerator on every room, a common kitchen at the ground floor, and Friendly, Kind, & Polite Staff.",
  },
  {
    name: "Ayush Grover",
    text: "Surely the best P.G in Noida. Worth the prices they offer! From Fully Automatic Washing Machines, Personal Refrigerator on every room, a common kitchen at the ground floor, and Friendly, Kind, & Polite Staff.",
  },
];

const Testimonials = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative w-full overflow-x-hidden bg-[#f9fafb] py-20">
      {/* ===== Background Section (Image + Heading) ===== */}
      <div className="relative max-w-[1400px] mx-auto ml-24 px-6">
        <div className="flex flex-col md:flex-row items-start gap-8">
          {/* Left Image */}
          <div className="w-full md:w-[40%]">
            <img
              src="https://www.happy-living.co.in/assets/img/Review-img.png" // replace with your image
              alt="Customer Experience"
              className="w-full h-[33rem] rounded-3xl object-cover"
            />
          </div>

          {/* Heading */}
          <div className="flex ml-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
              What Our Customers{" "}
              <span className="text-[#58a0c8]">Say <br /><span>About Us</span></span>
            </h2>
          </div>
        </div>
      </div>

      {/* ===== Floating Card Section ===== */}
      <div className="absolute left-[61rem] top-56 bottom-2 bg-[#f9fafb]  transform -translate-x-1/2 w-full max-w-[1300px] px-4">
        <div className="relative ">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-hidden scroll-smooth scrollbar-hide pb-4"
          >
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="min-w-[380px] h-[23.1rem]  bg-white rounded-lg mt-4 p-6 border-0"
              >
                <FaQuoteLeft className="text-[#58a0c8] text-3xl mb-4" />
                <div className="h-44 mt-8">
                  <p className="text-gray-700 text-sm ">{item.text}</p>
                </div>
                <h4 className="font-bold mt-14 text-gray-900">{item.name}</h4>
              </div>
            ))}
          </div>

          {/* Arrows */}
          <div className="absolute -bottom-11 overflow-x -left-55 flex gap-3">
            <button
              onClick={() => scroll("left")}
              className="px-4 text-2xl bg-white h-12 w-14 rounded-md shadow  hover:bg-gray-100"
            >
              <FaArrowLeft  />
            </button>
            <button
              onClick={() => scroll("right")}
              className="px-4 text-2xl bg-white rounded-md h-12 w-14 shadow  hover:bg-gray-100"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
