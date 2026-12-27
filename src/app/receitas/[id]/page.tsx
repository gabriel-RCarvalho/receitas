import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { recipes } from "@/lib/data";
import { notFound } from "next/navigation";

interface RecipePageParams {
    params: {
        id: string;
    }
}

export default function ReceitaPage({ params }: RecipePageParams) {

    const recipe = recipes.find((recipe) => recipe.id === params.id);

    if (!recipe) {
        return notFound();
    }

    return (

        <main className="grow text-black bg-white py-8">
            <div className="container mx-auto">
                <Link className="flex text-orange-500 hover:text-orange-700" href="/receitas">
                    <ChevronLeft />
                    Voltar para receitas
                </Link>

                <section>
                    {/* imagem */}
                    <div className="relative h-96 w-full">
                        <Image
                            src={recipe.image}
                            fill
                            alt={recipe.title} />
                    </div>

                    {/* descrição */}
                    <div>
                        <h1>{recipe.title}</h1>
                        <p>{recipe.description}</p>

                        {/* infos de preparo */}
                        <div>
                            {/* TODO componentes */}
                        </div>

                        {/* colunas */}
                        <div>

                            {/* ingredientes */}
                            <ul>
                                {recipe.ingredients.map((ingredient) => (
                                    <li>{ingredient}</li>
                                ))}
                            </ul>

                            {/* preparo */}
                            <div>
                                {/* TODO */}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}