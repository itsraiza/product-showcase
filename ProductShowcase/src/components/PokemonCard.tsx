import { useEffect, useState } from "react";
import { api } from "../Api/pokeApi";

interface Props {
    name: string;
    url: string;
}

export default function PokemonCard({name}: Props) {
    const [image, setImage] = useState("");

    useEffect(() => {
        api.get(`/pokemon/${name}`).then((res) => {
            setImage(res.data.sprites.front_default);
        });
    }, [name]);

    return (
        <div className="p-4 bg-white shadow rounded text-center hover:scale-105 transition">
            <img
            src={image}
            alt={name}
            className="w-20 mx-auto"
            />
            <p className="capitalize mt-2 font-semibold">{name}</p>
        </div>
    )
}