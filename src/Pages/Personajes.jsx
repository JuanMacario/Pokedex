import { useContext, useEffect, useState } from "react"
import { CardPokemon } from "../Components/Card-Pokemon"
import { PokemonContext } from "../Context/PokemonContext"
import { Form, InputGroup } from "react-bootstrap"

const Personajes = () => {
    const [pokemons, setPokemons] = useState([[]])
    const { getPokemon } = useContext(PokemonContext)
    const [pokemonsFilter, setPokemosFilters] = useState([[]])

    useEffect(() => {
        const getPoke = async () => {
            let pokemonsApi = await getPokemon()
            setPokemons(pokemonsApi)
            setPokemosFilters(pokemonsApi)
        }

        getPoke()
    }, [])

    const buscador = (event) => {
        const PokemonEncontrado = pokemons.filter(pokemon => pokemon.name.toLowerCase().includes(event.toLowerCase()))
        setPokemosFilters(PokemonEncontrado)
        console.log(PokemonEncontrado)
    }

    return (
        <div className="page-pokemon">
            <section className="buscador-Pokemon">
                <div className="buscador-Pokemon-header">
                    <div>
                        <h2>Busca tu Pokémon</h2>
                        <p>Encuentra a tu compañero ideal por nombre.</p>
                    </div>
                </div>
                <InputGroup className="pokemon-search-input">
                    <Form.Control
                        type="search"
                        placeholder="Buscar Pokémon..."
                        aria-label="Buscar Pokémon"

                        onChange={(e) => buscador(e.target.value)}
                    />
                </InputGroup>
            </section>

            <div className="contenedor-Pokemon">
                {pokemonsFilter.map(pokemon => (
                    <CardPokemon key={pokemon.name} {...pokemon} />
                ))
                }
            </div>
        </div>
    )
}

export { Personajes }