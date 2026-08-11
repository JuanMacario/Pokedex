import { useContext, useEffect } from "react"
import { CardPokemon } from "../Components/Card-Pokemon"
import { PokemonContext } from "../Context/PokemonContext"
import { Form, InputGroup } from "react-bootstrap"
import PokemonLoader from "../Components/loadingPokemon"
import { NavLink } from "react-router"
import './personajes.css'

const Personajes = () => {

    const { pokemons, pokemonsFilter, loadig, setPokemosFilters, paginados, page, setPage } = useContext(PokemonContext)

    const buscador = (event) => {
        const PokemonEncontrado = pokemons.filter(pokemon => pokemon.name.toLowerCase().includes(event.toLowerCase())).slice(0, 20)

        if (event === '') {
            setPokemosFilters(pokemons)
        } else {
            setPokemosFilters(PokemonEncontrado)
        }
    }

    const irAdelante = () => {
        setPage(prev => pokemons.length < 20 ? prev : prev + 1)
        setPokemosFilters(paginados)
    }

    const irAtras = () => {
        setPage(prev => prev === 0 ? prev : prev - 1)
        setPokemosFilters(pokemons)
    }

    useEffect(() => {
        setPokemosFilters(pokemons)
    }, [setPokemosFilters, pokemons])

    return (
        <div className="page-pokemon">
            <div className="page-pokemon-container">
                {/* Panel de Control y Búsqueda */}
                <section className="buscador-Pokemon">
                    <div className="buscador-Pokemon-header">
                        <div className="title-group">
                            <span className="terminal-path">&gt; BASE_DE_DATOS // CATÁLOGO</span>
                            <h2>CONSULTA DE ESPECÍMENES</h2>
                            <p>Explora el registro biológico general o filtra por identificación.</p>
                        </div>

                        <NavLink to="/favoritos" className="btn-favorites-nav">
                            <span className="star-icon">★</span>
                            <span>VER FAVORITOS</span>
                        </NavLink>
                    </div>

                    {/* Barra de Búsqueda */}
                    <div className="search-controls-wrapper">
                        <InputGroup className="pokemon-search-input">
                            <InputGroup.Text className="search-icon-addon">🔍</InputGroup.Text>
                            <Form.Control
                                type="search"
                                placeholder="Ingresar nombre del Pokémon a rastrear..."
                                aria-label="Buscar Pokémon"
                                onChange={(e) => buscador(e.target.value)}
                                className="cyber-input"
                            />
                        </InputGroup>

                        {/* Botones de Paginación Táctica */}
                        <div className="pagination-controls">
                            <button 
                                onClick={irAtras} 
                                className="btn-cyber-nav"
                                disabled={page === 0}
                            >
                                ◄ ANTERIOR
                            </button>
                            <span className="page-indicator">SEC_{String(page + 1).padStart(2, '0')}</span>
                            <button 
                                onClick={irAdelante} 
                                className="btn-cyber-nav"
                            >
                                SIGUIENTE ►
                            </button>
                        </div>
                    </div>
                </section>

                {/* Grid Contenedor de las Cards */}
                <div className="contenedor-Pokemon">
                    {loadig ? (
                        <PokemonLoader />
                    ) : (
                        pokemonsFilter?.map((pokemon) => (
                            <CardPokemon key={pokemon.name} {...pokemon} />
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export { Personajes }