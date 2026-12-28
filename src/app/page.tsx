import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { recipes } from "@/lib/data";
import RecipeCard from "@/components/recipeCard";

export default function Home() {

  const featureRecipes = recipes.slice(0, 3);

  return (

    <main className="grow text-black bg-white text-sm ">

      {/* hero */}
      <section className="bg-orange-50 py-12">
        <div className="flex flex-col gap-6 items-center text-center container mx-auto">
          <h1 className="text-5xl font-bold">Receitas deliciosas</h1>
          <p className="text-xl">Descubra receitas simples e saborosas para todas as ocasiões</p>

          <Link className="bg-orange-500 hover:bg-orange-700 transition-colors text-white font-bold rounded-lg px-3 py-2" href="/receitas">
            Ver todas as receitas
          </Link>
        </div>
      </section>

      {/* destaque */}
      <section className="py-12">
        <div className="flex flex-col items-center container mx-auto gap-8">
          <h2 className="text-lg font-bold">Receitas em destaque</h2>

          <div className="grid grid-flow-row grid-cols-1 sm:flex w-full gap-8 min-[320px]:max-[450px]:max-w-75 min-[450px]:max-[640px]:max-w-107.5">
            {featureRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          <Link className="flex text-orange-400 hover:text-orange-700 transition-colors" href="/receitas">
            Ver todas as receitas
            <ChevronRight />
          </Link>
        </div>
      </section>

    </main>
  );
}
