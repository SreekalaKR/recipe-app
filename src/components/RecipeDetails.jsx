import { motion } from "framer-motion";

function RecipeDetails({ recipe, favorites, toggleFavorite }) {
  if (!recipe)
    return <p className="text-gray-500">Select a recipe</p>;

  const isFav = favorites.find((f) => f.id === recipe.id);

  return (
    <motion.div
      key={recipe.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-3xl font-bold leading-tight">
        {recipe.title}
      </h2>

      <img
        src={recipe.image}
        className="mt-5 rounded-2xl w-full h-64 object-cover shadow-lg"
      />

      <button
        onClick={() => toggleFavorite(recipe)}
        className="mt-4 px-4 py-2 rounded-lg 
        bg-orange-500/90 hover:bg-orange-600 
        transition-all duration-300 shadow-md hover:shadow-lg"
      >
        {isFav ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
      </button>

      {/* Ingredients */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold text-orange-400">
          Ingredients
        </h3>

        <ul className="mt-3 grid grid-cols-2 gap-2 text-gray-300">
          {recipe.ingredients?.map((item, i) => (
            <li key={i} className="bg-white/5 px-3 py-1 rounded-lg">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Instructions */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold text-orange-400">
          Instructions
        </h3>

        <p className="mt-3 text-gray-300 leading-relaxed whitespace-pre-line">
          {recipe.instructions}
        </p>
      </div>
    </motion.div>
  );
}

export default RecipeDetails;