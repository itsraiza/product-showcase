import { createContext, useContext, useState, type ReactNode } from "react";

interface FavContextType {
    favorite: string[]
    togglePokemon: (name: string) => void
}

const FavContext = createContext<FavContextType>({
    favorite: [],
    togglePokemon: () => {},
});

export function FavoriteProvider({children}: {children: ReactNode}) {
    const [favorite, setFavorite] = useState<string[]>([]);

    const togglePokemon = (name:string) => {
        setFavorite((current) => {
            if (current.includes(name)) {
                return current.filter((p) => p !== name);
            }
            if (current.length >= 6) return current;
            return [...current, name]
        });
    };

    return (
        <FavContext.Provider value={{favorite, togglePokemon}}>
            {children}
        </FavContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFav() {
    return useContext(FavContext)
}