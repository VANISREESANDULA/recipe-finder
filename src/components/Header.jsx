import React from "react";

export default function Header() {
  return (
    <header  data-aos="zoom-in" className="text-center p-30 ">
      <h1 data-aos="zoom-in"className="text-5xl font-bold text-white drop-shadow-lg">
        🍽️ Taylor’s Recipe Finder
      </h1>
      <p data-aos="zoom-in" data-aos-delay="200" className="text-gray-200 mt-6 text-xl">
        Find recipes based on what’s in your kitchen!
      </p>
    </header>
  );
}

