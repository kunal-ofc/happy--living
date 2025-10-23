import React from "react";
import {
  BoltIcon,
  LightBulbIcon,
  WifiIcon,
  ShieldCheckIcon,
  HomeModernIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

const features = [
  {
    title: "Tech enabled solutions",
    desc: "Experience smart living with integrated technology, powered by digital convenience and automated systems designed for urban lifestyles.",
    icon: LightBulbIcon,
  },
  {
    title: "24/7 power backup",
    desc: "Never face an outage again—enjoy uninterrupted power for comfort and convenience.",
    icon: BoltIcon,
  },
  {
    title: "Fully furnished",
    desc: "Move-in ready with modern furniture and essentials—stylish rooms with everything you need.",
    icon: HomeModernIcon,
  },
  {
    title: "Cleaning & maintenance",
    desc: "Dedicated housekeeping & maintenance keep your space pristine and worry-free.",
    icon: SparklesIcon,
  },
  {
    title: "High speed internet",
    desc: "Fast, reliable Wi-Fi for work and play—stay productive anywhere on the property.",
    icon: WifiIcon,
  },
  {
    title: "24/7 Security",
    desc: "Round-the-clock safety with CCTV coverage and trained guards for full protection.",
    icon: ShieldCheckIcon,
  },
];

const Features = () => {
  return (
    <div className="px-28 py-24">
      {/* Heading */}
      <div className="text-left flex  mb-12">
        <span className="ml-10">
          <h2 className="text-4xl font-semibold text-gray-900">
            Powerful Features to Keep
          </h2>
          <h3 className="text-4xl font-semibold text-[#58a0c8] mt-1">
            Your Finances On Track
          </h3>
        </span>
        <p className="text-gray-500 w-[30rem] mr-14 text-left mt-0 max-w-3xl mx-auto">
          Enjoy fully furnished spaces with 24/7 power, high-speed internet,
          security, self-service laundry, and tech-enabled convenience.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((item, index) => (
          <div
            key={index}
            className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm transition-all duration-300 hover:bg-sky-50 hover:-translate-y-2 hover:shadow-lg"
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-gray-100 transition-colors duration-300 group-hover:bg-sky-200">
              <item.icon className="w-7 h-7 text-gray-600 transition-colors duration-300 group-hover:text-white" />
            </div>

            {/* Text */}
            <h4 className="font-semibold text-gray-800 mb-2">{item.title}</h4>
            <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
