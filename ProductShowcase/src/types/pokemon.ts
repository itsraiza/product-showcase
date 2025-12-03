export interface PokemonListItem {
    name: string;
    url: string;
}

export interface PokemonDetails {
    name: string;
    height: number;
    weight: number;
    sprites: {
        othes: {
            "official-artwork": {
                front_default: string;
            };
        };
    };
    types: {
        type: {name: string}
    }[];
}