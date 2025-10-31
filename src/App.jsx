import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";
import bgImage from "./assets/img1.webp";
import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
  const [ingredient, setIngredient] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dataPresent, setDataPresent] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  useEffect(() => {

    document.body.style.overflow = selectedMeal ? "hidden" : "auto";
  }, [selectedMeal]);

  const fetchRecipes = async () => {
    if (!ingredient.trim()) {
      setError("Please enter at least one ingredient.");
      return;
    }

    setLoading(true);
    setError("");
    setMeals([]);
    setDataPresent(false);

    const ingredients = ingredient
      .split(/[, ]+/)
      .map((i) => i.trim())
      .filter(Boolean);

    let allMeals = [];

    try {
      for (const ing of ingredients) {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`
        );
        const data = await res.json();
        if (data.meals) allMeals = [...allMeals, ...data.meals];
      }

      setIngredient("");

      const uniqueMeals = Array.from(
        new Map(allMeals.map((m) => [m.idMeal, m])).values()
      );

      const detailedMeals = await Promise.all(
        uniqueMeals.map(async (meal) => {
          const res = await fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
          );
          const data = await res.json();
          return data.meals[0];
        })
      );

      setMeals(detailedMeals);
      if (detailedMeals.length === 0) setDataPresent(true);
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundAttachment: "fixed",
        }}
      ></div>
      <div className="bg-black/60 min-h-screen w-full flex flex-col items-center">
        <Header />
        <SearchBar
          ingredient={ingredient}
          setIngredient={setIngredient}
          fetchRecipes={fetchRecipes}
        />

        {!loading && !error && meals.length === 0 && (
          <p className="mt-6 text-gray-200 text-xl">Search to see recipes 🍳</p>
        )}

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6 px-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="mx-auto w-full max-w-sm rounded-xl border border-blue-300 p-4 shadow-md bg-white/10 backdrop-blur-sm"
              >
                <div className="flex animate-pulse space-x-4">
                  <div className="size-10 rounded-full bg-gray-300"></div>
                  <div className="flex-1 space-y-6 py-1">
                    <div className="h-2 rounded bg-gray-300"></div>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2 h-2 rounded bg-gray-300"></div>
                        <div className="col-span-1 h-2 rounded bg-gray-300"></div>
                      </div>
                      <div className="h-2 rounded bg-gray-300"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {error && <p className="text-red-400 mt-4">{error}</p>}

        {!loading && dataPresent ? (
          <h1 className="text-xl font-bold text-white">No data Found</h1>
        ) : (
          <RecipeList meals={meals} onSelect={setSelectedMeal} />
        )}

        {selectedMeal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
            <div className="bg-white rounded-xl w-11/12 max-w-3xl p-6 relative overflow-y-auto max-h-[90vh] shadow-xl">
              <button
                onClick={() => setSelectedMeal(null)}
                className="absolute top-3 right-1 text-2xl font-bold text-gray-700 hover:text-black"
              >
                ×
              </button>

              <img
                src={selectedMeal.strMealThumb}
                alt={selectedMeal.strMeal}
                className="w-full h-64 object-cover rounded-xl mb-4"
              />

              <h2 className="text-2xl font-semibold mb-2 text-orange-600">
                {selectedMeal.strMeal}
              </h2>

              <p className="text-gray-700 mb-3 whitespace-pre-line">
                {selectedMeal.strInstructions}
              </p>

              {selectedMeal.strYoutube && (
                <a
                  href={selectedMeal.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 underline"
                >
                  Watch on YouTube →
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

