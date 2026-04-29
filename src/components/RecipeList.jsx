import RecipeCard from "./RecipeCard";

function RecipeList({ recipes, onSelect, selectedRecipe }) {
  return (
    <div className="space-y-4">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onClick={() => onSelect(recipe.id)}
          isSelected={selectedRecipe?.id === recipe.id}
        />
      ))}
    </div>
  );
}

export default RecipeList;