import { motion } from "framer-motion";

function RecipeCard({ recipe, onClick, isSelected }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      className={`group cursor-pointer rounded-xl overflow-hidden 
      bg-white/5 backdrop-blur-lg border transition-all duration-300
      ${
        isSelected
          ? "border-orange-500 shadow-lg"
          : "border-white/10 hover:border-orange-400"
      }`}
    >
      <div className="relative overflow-hidden">
        <img
          src={recipe.image}
          className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

        <h2 className="absolute bottom-2 left-3 right-3 text-white text-sm font-semibold line-clamp-2">
          {recipe.title}
        </h2>
      </div>
    </motion.div>
  );
}

export default RecipeCard;