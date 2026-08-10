import { useContext } from "react"
import { PokemonContext } from "../Context/PokemonContext"
import { CardPokemon } from "../Components/Card-Pokemon"

const Favorites = () => {
    const { favorites } = useContext(PokemonContext)

    return (
        <>
            {favorites.length > 0 ? favorites.map(pokemon => (
                <CardPokemon {...pokemon} />
            )) : <p>¿No tienes pokemons favoritos?</p>}
        </>
    )
}

export { Favorites }