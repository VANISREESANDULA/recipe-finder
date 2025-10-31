import React from "react";

export default function SearchBar({ ingredient, setIngredient, fetchRecipes }) {
  return (
    <div data-aos="zoom-in" className=" text-center -mt-20">
      <p className="text-white mb-3 p-2 text-xl">
        Enter one or more ingredients (e.g., <b>chicken tomato onion</b>)
      </p>
      <div className="flex justify-center gap-2 p-4 ">
        <input
          type="text"
          placeholder="Type ingredients..."
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          className="border text-white border-gray-300 rounded-lg px-4 py-2 w-80 focus:ring-2 focus:ring-orange-400 outline-none"
        />
        <button 
          onClick={fetchRecipes}
          className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
        >
          Search
        </button>
      </div>
    </div>
  );
}

