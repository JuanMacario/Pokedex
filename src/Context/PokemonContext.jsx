import { createContext } from "react";
import apiClient from "../utils/Api";

const PokemonContext = createContext()

const PokemonProvider = ({ children }) => {

    const getPokemon = async () => {
        const response = await apiClient.get('/pokemon', { params: { limit: 500 } })

        const conjuntoPokemon = await Promise.all(response.data.results.map(async (item) => {
            const pokemon = await apiClient.get(item.url)
            return {
                name: pokemon.data.name,
                type: pokemon.data.types.map(item => item.type.name),
                image: pokemon.data.sprites.other.home.front_default
            }

        }))



        return conjuntoPokemon

    }

    return (
        <PokemonContext.Provider value={{
            getPokemon,

        }}>
            {children}
        </PokemonContext.Provider>
    )
}

export { PokemonContext, PokemonProvider }



/*const pokemon = await apiClient.get(response.data.results[5].url)
const pokemonMio = {
    name: pokemon.data.name,
    type: pokemon.data.types.map(item => item.type.name),
    image: pokemon.data.sprites.other.home.front_default
}
console.log(pokemonMio)
return response.data*/