import React from "react";

export default function RecipeModal({ meal, onClose }) {
  if (!meal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div
        data-aos="fade-up"
        className="bg-white rounded-2xl shadow-lg w-11/12 md:w-2/3 lg:w-1/2 max-h-[90vh] overflow-y-auto p-6 relative"
      >
        <button
          onClick={onClose}
          className="absolute top-1 right-3 text-gray-600 hover:text-red-500 text-2xl font-bold"
        >
          &times;
        </button>
        <br /><br />
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="rounded-lg mb-4 w-full h-60 object-cover"
        />

        <h2 className="text-2xl font-semibold text-center text-orange-600 mb-2">
          {meal.strMeal}
        </h2>
        <p className="text-center text-gray-500 italic mb-4">
          {meal.strArea} • {meal.strCategory}
        </p>
        {meal.strYoutube && (
          <div className="mt-6 text-center">
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
              ▶ Watch on YouTube
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

