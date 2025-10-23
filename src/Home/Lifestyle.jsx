import React from "react";
import { HomeIcon, ScaleIcon, UsersIcon } from "@heroicons/react/24/outline";

const features = [
  {
    title: "Verified Properties",
    desc: "Every listing is meticulously verified to ensure its authenticity and accuracy.",
    icon: HomeIcon,
  },
  {
    title: "Legal Assistance",
    desc: "We offer professional legal guidance to empower you in making well-informed decisions.",
    icon: ScaleIcon,
  },
  {
    title: "Extensive User Base",
    desc: "Become part of our thriving community of over one million satisfied clients.",
    icon: UsersIcon,
  },
];

const Lifestyle = () => {
  return (
    <section className="w-full bg-[#f9fbfd] py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        {/* Left Section */}
        <div className="flex-1 ml-10 -mt-42">
          <h2 className="text-[2.1rem] font-semibold mt-3 text-gray-900 mb-2">
            A lifestyle Tailor-made
          </h2>
          <h2 className="text-[2.1rem] font-semibold -mt-5 text-[#52A4DA] mb-10">
            for you
          </h2>

          <div className="flex flex-col gap-12 relative">
            {features.map((item, index) => (
              <div key={index} className="flex items-start gap-6">
                <div className="relative flex flex-col items-center">
                  <div className="bg-[#52A4DA] rounded-full p-4">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  {index !== features.length - 1 && (
                    <div className="absolute top-14 bottom-[-3rem] w-px bg-gray-300"></div>
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-[13px] mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <img
            src="https://www.happy-living.co.in/assets/img/Lifestale%20section.png"
            alt="Modern Living Room"
            className="rounded-3xl -mt-8 h-[34.3rem] shadow-lg w-[34.39rem] ml-[0.6rem] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Lifestyle;
