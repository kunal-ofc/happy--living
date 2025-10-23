import React from "react";

const ListProperty = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-[63vh] bg-[#f9fafb] px-4 text-center">
      <h1 className="text-4xl sm:text-4xl ml-12 mt-16 font-semibold text-gray-900 mb-4">
        List Your Vacant Space with Happy Living and Start Earning
      </h1>
      <p className="text-gray-700 max-w-4xl text-[15px] mb-8">
        We offer reliable property management, comprehensive tenant screening,
        and other key services designed for your success.
      </p>
      <button className="bg-[#59a0c8] text-white font-semibold text-lg px-8 py-4 rounded-full hover:-translate-y-1 hover:shadow-lg shadow-[#79bfe5] hover:bg-[#3f8eb8] transition duration-300">
        List your property
      </button>
    </section>
  );
};

export default ListProperty;
