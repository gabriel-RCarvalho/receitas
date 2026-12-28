import RecipeCard from "@/components/recipeCard";
import { recipes } from "@/lib/data";

export default function ReceitasPage() {

    return (

        <main className="grow text-black bg-white py-8">
            <div className="flex flex-col items-center container mx-auto">

                <h1 className="text-3xl font-bold">Todas as receitas</h1>

                <div className="grid grid-cols-1 sm:grid-cols-3 min-[320px]:max-[450px]:max-w-75 min-[450px]:max-[640px]:max-w-107.5 gap-8 mt-8">
                    {recipes.map((recipe) => (
                        <RecipeCard key={recipe.id} recipe={recipe} />
                    ))}
                </div>
            </div>
        </main>
    )
}