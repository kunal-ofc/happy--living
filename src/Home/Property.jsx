import React from 'react'

const properties = [
  {
    name: "Apna Girls PG",
    price: "₹23,999",
    img: "https://happyliving-website-images.s3.amazonaws.com/hl-property-image/40/property_card_image/6917584f-bdc7-41bd-a237-f0e20f35232a_Pi7_image_tool_(1).jpeg",
  },
  {
    name: "Himalaya PG",
    price: "₹30,000",
    img: "https://happyliving-website-images.s3.amazonaws.com/hl-property-image/41/property_card_image/716fd054-38cb-4a16-969c-32daba083248_Himalaya_Pg_img-10.jpg",
  },
  {
    name: "Gurgaon Stay Pg sector-38",
    price: "₹22,500",
    img: "https://happyliving-website-images.s3.amazonaws.com/hl-property-image/42/property_card_image/9f2b4d2d-c7d1-4a88-9786-5cdcf3d47484_StayPG-img-_(5).jpeg",
  },
  {
    name: "Happy Living Sector-116",
    price: "₹23,999",
    img: "https://happyliving-website-images.s3.amazonaws.com/hl-property-image/86/property_card_image/3df24fb3-fd53-4bfb-b350-dbc3c880f88a_1.jpg",
  },
  {
    name: "Happy Living Sector-104",
    price: "₹22,999",
    img: "https://happyliving-website-images.s3.amazonaws.com/hl-property-image/39/property_card_image/d1ad1d2f-eed5-484a-b143-ae1fe438e6c2_sector104img2.jpeg",
  },
];

export default function Property() {
  return (
    <section className="w-full px-6 py-10">
      <h2 className="text-3xl md:text-[2rem] -mt-[5.4rem] ml-[5.5rem] font-semibold text-left mb-8">
        Our Recommended Properties{" "}
        <span className="text-[#58a0c8]">- Popular Localities</span>
      </h2>

      <div  className="flex gap-[1.2rem] ml-20 justify-start">
        {properties.map((p, i) => (
          <div
            key={i}
            className=" w-52 h-[11.1rem] rounded-2xl  flex flex-col"
          >
            <div className="relative w-52 ">
              <img
                src={p.img}
                alt={p.name}
                className="w-52 h-[11.1rem]  rounded-2xl  object-cover"
              />
              <span className="absolute top-3 left-3 bg-white text-gray-800 text-[11px] font-medium px-2 py-1 rounded-full shadow">
                Recommended
              </span>
            </div>

            <div className="p-4 flex flex-col justify-start flex-1">
              <h3 className="font-semibold text-gray-800 -ml-3 -mt-2 text-[12px] mb-1">
                {p.name}
              </h3>
              <p className="text-gray-600 text-[10px] font-semibold -ml-3 -mt-1 mb-4">{p.price}</p>

              <div className=" text-[12px] -ml-5 -mt-2 flex flex-wrap justify-between">
                <button className="border border-gray-300 text-gray-500 rounded-full px-2 py-1  hover:text-white hover:bg-[#58a0c8]">
                  Visit Now
                </button>
                <button className="border border-gray-300 text-gray-500 rounded-full px-2 py-1 ml-9 hover:text-white hover:bg-[#58a0c8]">
                  Schedule Visit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
