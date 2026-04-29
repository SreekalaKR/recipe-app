import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import RecipeList from "./components/RecipeList";
import SearchBar from "./components/SearchBar";
import RecipeDetails from "./components/RecipeDetails";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const [view, setView] = useState("home");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔍 SEARCH API (TheMealDB)
  const fetchRecipes = async (query = "chicken") => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );

      const data = await res.json();

      if (!data.meals) {
        setRecipes([]);
        setSelectedRecipe(null);
        return;
      }

      const formatted = data.meals.map((meal) => ({
        id: meal.idMeal,
        title: meal.strMeal,
        image: meal.strMealThumb,
        instructions: meal.strInstructions,
        ingredients: Object.keys(meal)
          .filter(
            (key) => key.startsWith("strIngredient") && meal[key]
          )
          .map((key) => meal[key]),
      }));

      setRecipes(formatted);
      setSelectedRecipe(formatted[0]);
    } catch {
      setError("Failed to fetch recipes");
    } finally {
      setLoading(false);
    }
  };

const fetchRandomRecipe = async () => {
  try {
    setLoading(true);
    setError("");

    const res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/random.php"
    );

    const data = await res.json();
    const meal = data.meals[0];

    const formatted = {
      id: meal.idMeal,
      title: meal.strMeal,
      image: meal.strMealThumb,
      instructions: meal.strInstructions,
      ingredients: Object.keys(meal)
        .filter(
          (key) => key.startsWith("strIngredient") && meal[key]
        )
        .map((key) => meal[key]),
    };

    setRecipes([formatted]);
    setSelectedRecipe(formatted);

    // ❌ DO NOT CHANGE VIEW HERE
    // setView("home"); ← remove this

  } catch {
    setError("Failed to fetch random recipe");
  } finally {
    setLoading(false);
  }
};

  // 🔄 SEARCH EFFECT
  useEffect(() => {
    if (view === "home") {
      const delay = setTimeout(() => {
        fetchRecipes(search || "chicken");
      }, 700);
      return () => clearTimeout(delay);
    }
  }, [search, view]);

  // ❤️ FAVORITES
  const toggleFavorite = (recipe) => {
    let updated;

    if (favorites.find((f) => f.id === recipe.id)) {
      updated = favorites.filter((f) => f.id !== recipe.id);
    } else {
      updated = [...favorites, recipe];
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const displayedRecipes =
    view === "favorites" ? favorites : recipes;

  return (
    <div className="min-h-screen text-white bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      
      {/* HERO */}
      <div className="relative h-[300px] overflow-hidden">
        
        {/* IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop"
          className="absolute w-full h-full object-cover scale-105"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90"></div>

        {/* CONTENT */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full gap-6 text-center px-4">
          
          {/* TITLE */}
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Discover & Cook
            <span className="block bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
              Delicious Recipes
            </span>
          </h1>

          {/* NAVBAR */}
          <div className="flex items-center justify-between w-full max-w-xl">
            
            {/* LEFT */}
            <div className="flex gap-2 bg-white/5 backdrop-blur-md p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setView("home")}
                className={`px-4 py-1.5 rounded-lg text-sm ${
                  view === "home"
                    ? "bg-orange-500 text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Home
              </button>

              <button
                onClick={() => setView("favorites")}
                className={`px-4 py-1.5 rounded-lg text-sm ${
                  view === "favorites"
                    ? "bg-orange-500 text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                ❤️ Favorites
              </button>
            </div>

            {/* 🎲 SURPRISE (FIXED) */}
            <button
              onClick={fetchRandomRecipe}
              className="px-4 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 
              rounded-lg text-sm font-medium hover:scale-105 active:scale-95 transition"
            >
              🎲 Surprise
            </button>
          </div>

          {/* SEARCH */}
          {view === "home" && (
            <div className="w-full max-w-xl">
              <SearchBar search={search} setSearch={setSearch} />
            </div>
          )}
        </div>
      </div>

      {/* MAIN */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-6xl mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        
        {/* LIST */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 
        rounded-2xl p-5 h-[65vh] md:h-[72vh] overflow-y-auto custom-scroll">
          
          {loading ? (
            <p className="text-center text-gray-400">Loading...</p>
          ) : displayedRecipes.length === 0 ? (
            <p className="text-center text-gray-500 mt-10">
              No recipes found 😔
            </p>
          ) : (
            <RecipeList
              recipes={displayedRecipes}
              onSelect={(id) => {
                const source =
                  view === "favorites" ? favorites : recipes;
                const found = source.find((r) => r.id === id);
                setSelectedRecipe(found);
              }}
              selectedRecipe={selectedRecipe}
            />
          )}
        </div>

        {/* DETAILS */}
        <div className="md:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 
        rounded-2xl p-6 h-[65vh] md:h-[72vh] overflow-y-auto custom-scroll">
          
          <RecipeDetails
            recipe={selectedRecipe}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        </div>

      </motion.div>

      {error && (
        <p className="text-center text-red-400 mt-4">{error}</p>
      )}
    </div>
  );
}

export default App;