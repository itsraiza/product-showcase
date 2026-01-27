import { useEffect, useState } from "react";
import type { PokemonListItem } from "../types/pokemon";
import { api } from "../Api/pokeApi";
import { Link } from "react-router-dom";
import PokemonCard from "../components/PokemonCard";

export default function Home() {
    const [list, setList] = useState<PokemonListItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        api
        .get("/pokemon?limit=151")
        .then((res) => setList(res.data.results))
        .finally(() => setLoading(false));
    }, []);

    const filtered = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

    if (loading) return <p className="text-center mt-6">Carregando...</p>

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <input
                type="text"
                placeholder="Buscar Pokémon"
                className="w-full p-3 mb-4 border rounded"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filtered.map((poke) => (
                    <Link
                        key={poke.name} to={`/pokemon/${poke.name}`}>
                        <PokemonCard name={poke.name} url={poke.url}/>
                    
                    </Link>
                ))}

            </div>
        </div>
    )
}
