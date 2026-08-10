import { createContext, useState } from "react";
import apiClient from "../utils/Api";
import { useEffect } from "react";

const PokemonContext = createContext()

const PokemonProvider = ({ children }) => {

    const [favorites, setFavorites] = useState([])
    const [pokemons, setPokemons] = useState([[]])
    const [pokemonsFilter, setPokemosFilters] = useState([[]])
    const [loadig, setloading] = useState(true)

    let conjuntoPokemon

    useEffect(() => {
        const getPoke = async () => {

            const response = await apiClient.get('/pokemon', { params: { limit: 151 } })

            conjuntoPokemon = await Promise.all(response.data.results.map(async (item) => {
                const pokemon = await apiClient.get(item.url)
                return {
                    id: pokemon.data.id,
                    name: pokemon.data.name,
                    type: pokemon.data.types.map(item => item.type.name),
                    image: pokemon.data.sprites.other.home.front_default,
                    isFavorite: false
                }
            }))

            setPokemons(conjuntoPokemon)
            setPokemosFilters(conjuntoPokemon)
            setloading(false)
        }

        getPoke()
    }, [])

    const getDetailPokemon = async (id) => {
        const pokemon = await apiClient.get(`/pokemon/${id}`)

        return pokemon.data
    }

    const addFavorite = (id) => {
        const pokemon = pokemons.find(pokemon => pokemon.id == id)

        setPokemons((pokes) => pokemons.map(pokemon => {
            return pokemon.id == id ? { ...pokemon, isFavorite: true } : pokemon
        }))

        setPokemosFilters((pokes) => pokemonsFilter.map(pokemon => {
            return pokemon.id == id ? { ...pokemon, isFavorite: true } : pokemon
        }))

        setFavorites([...favorites, {
            name: pokemon.name,
            image: pokemon.image,
            type: pokemon.type,
            id: pokemon.id
        }])



    }

    return (
        <PokemonContext.Provider value={{
            getDetailPokemon,
            addFavorite,
            favorites,
            pokemons,
            loadig,
            pokemonsFilter,
            setPokemosFilters,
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