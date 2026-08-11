import { createContext, useState } from "react";
import apiClient from "../utils/Api";
import { useEffect } from "react";

const PokemonContext = createContext()

const PokemonProvider = ({ children }) => {

    const [favorites, setFavorites] = useState([])
    const [pokemons, setPokemons] = useState([[]])
    const [paginados, setPaginados] = useState([])
    const [pokemonsFilter, setPokemosFilters] = useState([[]])
    const [loadig, setloading] = useState(true)
    const [page, setPage] = useState(0)

    let conjuntoPokemon

    useEffect(() => {
        const getPoke = async () => {
            console.log(page)
            //const response = await apiClient.get('/pokemon?limit=1025')
            const response = await apiClient.get(`/pokemon?limit=20&offset=${page * 20}`)


            conjuntoPokemon = await Promise.all(response.data.results.map(async (item) => {
                const pokemon = await apiClient.get(item.url)
                return {
                    id: pokemon.data.id,
                    name: pokemon.data.name,
                    type: pokemon.data.types.map(item => item.type.name),
                    image: pokemon.data.sprites.other.home.front_default,
                    isFavorite: favorites.some(poke => poke.id == pokemon.data.id)
                }
            }))
            console.log(conjuntoPokemon)
            // paginate(conjuntoPokemon)
            setPokemons(conjuntoPokemon)
            setPokemosFilters(conjuntoPokemon)
            setloading(false)
        }

        /*   const paginate = (pokemons) => {
   
               const limit = 20
               const offset = 20
               const paginado = []
   
               for (let i = 0; i < pokemons.length; i += parseInt(limit)) {
                   paginado.push(pokemons.slice(i, i + parseInt(limit)))
               }
               setPaginados(paginado)
               setPokemosFilters(paginado[0])
           }
   */
        getPoke()
    }, [page])

    const getDetailPokemon = async (id) => {
        const pokemon = await apiClient.get(`/pokemon/${id}`)

        return pokemon.data
    }

    const addFavorite = (id) => {
        if (!favorites.some(pokemon => pokemon.id == id)) {
            console.log(id)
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
    }

    useEffect(() => {
        console.log(pokemons, pokemonsFilter)
    }, [pokemons])



    return (
        <PokemonContext.Provider value={{
            getDetailPokemon,
            addFavorite,
            favorites,
            pokemons,
            loadig,
            pokemonsFilter,
            setPokemosFilters,
            paginados,
            page,
            setPage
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