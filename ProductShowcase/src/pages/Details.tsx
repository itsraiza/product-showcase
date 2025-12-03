import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { PokemonDetails } from "../types/pokemon";
import { useFav } from "../context/FavoriteContext";
import { api } from "../Api/pokeApi";

export default function Details (){
    const {name} = useParams();
    const [data, setData] = useState<PokemonDetails | null> (null);

    const {favorite, togglePokemon} = useFav();
    const isFavorite = favorite.includes(name || "");

    useEffect(() => {
        api.get(`/pokemon/${name}`).then((res) => setData(res.data));
    }, [name]);

    if (!data) return <p className="text-center mt-6">Carregando...</p>;

    return (
        <div className="p-6 text-center">
            <Link to={"/"} className="px-4 py-2 rounded mt-3 text-black cursor-pointer">Voltar a pagina inicial</Link>
            <h1 className="text-3xl font-bold capitalize">{data.name}</h1>

            <button
                onClick={() => togglePokemon(data.name)}
                className={`px-4 py-2 rounded mt-3 text-white cursor-pointer ${ isFavorite ? "bg-red-500" : "bg-green-500"}`}
            >
                {isFavorite ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
            </button>

            <img
                className="w-60 mx-auto mt-6"
                src={data.sprites.other["official-artwork"].front_default}
            />

            <h2 className="text-xl font-semibold mt-6">Tipos</h2>
            <p className="capitalize">
                {data.types.map((t) => t.type.name).join(", ")}
            </p>

            <p className="mt-4">Altura: {data.height}</p>
            <p>Peso: {data.weight}</p>

            <h2 className="text-xl font-semibold mt-6">Seus favoritos</h2>
            <p>{favorite.join(", ") || "Nenhum Pokémon nos favoritos ainda"}</p>
        </div>
    )
}