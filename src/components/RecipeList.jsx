import React from "react";
import RecipeCard from "./RecipeCard";

export default function RecipeList({ meals, onSelect }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 px-4 w-full max-w-6xl">
      {meals.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} onSelect={onSelect} />
      ))}
    </div>
  );
}

