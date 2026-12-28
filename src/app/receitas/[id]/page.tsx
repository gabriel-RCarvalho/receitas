import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { recipes } from "@/lib/data";
import { notFound } from "next/navigation";
import InfoPill from "@/components/infoPill";
import PreparationStep from "@/components/preparationStep";

interface RecipePageParams {
    params: {
        id: string;
    }
}

export const instant = false;
export default async function ReceitaPage({ params }: RecipePageParams) {

    const { id } = await params;

    const recipe = recipes.find((recipe) => recipe.id === id);

    if (!recipe) {
        return notFound()
    }

    return (

        <main className="grow text-black bg-white py-8">
            <div className="max-[640px]:flex max-[640px]:flex-col max-[640px]:items-center container mx-auto">
                <Link className="flex text-orange-500 hover:text-orange-700 mb-8" href="/receitas">
                    <ChevronLeft />
                    Voltar para receitas
                </Link>

                <section className="rounded-lg overflow-hidden shadow-md min-[320px]:max-[450px]:max-w-75 min-[450px]:max-[640px]:max-w-107.5">
                    {/* imagem */}
                    <div className="relative h-96 w-full">
                        <Image
                            src={recipe.image}
                            fill
                            alt={recipe.title}
                            className="object-cover" />
                    </div>

                    {/* descrição */}
                    <div className="flex flex-col gap-6 p-6">

                        <div className="max-[640px]:items-center max-[640px]:text-center">
                            <h1 className="text-3xl font-bold">{recipe.title}</h1>
                            <p>{recipe.description}</p>
                        </div>

                        {/* infos de preparo */}
                        <div className="grid grid-cols-2  sm:flex gap-4">
                            <InfoPill title="Preparo" info={recipe.prepTime} />
                            <InfoPill title="Cozimento" info={recipe.cookTime} />
                            <InfoPill title="Porções" info={recipe.servings} />
                            <InfoPill title="Categoria" info={recipe.category} />
                        </div>

                        {/* colunas */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 ">

                            <div className="pb-8">
                                <h2 className="text-xl font-bold mb-4 max-[640px]:items-center max-[640px]:text-center">Ingredientes</h2>

                                {/* ingredientes */}
                                <ul className="list-disc list-inside space-y-2">
                                    {recipe.ingredients.map((ingredient) => (
                                        <li key={ingredient} className="marker:text-orange-500">{ingredient}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* preparo */}
                            <div className="pb-8">
                                <h2 className="text-xl font-bold mb-4 max-[640px]:items-center max-[640px]:text-center">Modo de preparo</h2>

                                <ol className="space-y-4">
                                    {recipe.instructions.map((instruction, index) => (

                                        <PreparationStep key={instruction} index={index + 1} description={instruction} />
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}