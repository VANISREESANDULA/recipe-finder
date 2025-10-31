import React from "react";

export default function RecipeCard({ meal, onSelect }) {
  return (
    <div
      data-aos="zoom-in"
      className="bg-white rounded-xl shadow-md overflow-hidden  hover:scale-105 transition-transform duration-300"
    >
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 text-center">
        <h2 className="font-semibold text-lg text-gray-800 mb-2">
          {meal.strMeal}
        </h2>

        <p className="text-gray-600 text-sm line-clamp-3 mb-3">
          {meal.strInstructions
            ? meal.strInstructions.slice(0, 100) + "..."
            : "No instructions available."}
        </p>

        <button
          onClick={() => onSelect(meal)}
          className="text-orange-500 font-medium hover:text-orange-600 transition-colors"
        >
          View Full Recipe →
        </button>
      </div>
    </div>
  );
}

