import { useContext } from "react"
import { Card, Button } from "react-bootstrap"
import { NavLink } from "react-router"
import { PokemonContext } from "../Context/PokemonContext"
import './card.css'

const CardPokemon = ({ id, name, image, type, isFavorite, }) => {
    const { addFavorite } = useContext(PokemonContext)

    return (
        <Card key={name} className="pokedex-hitech-card">
            {/* Cabecera de estado con ID resaltado */}
            <div className="card-top-bar">
                <span className="card-id-badge">ID #{String(id).padStart(3, '0')}</span>
                <span className="card-status-dot"></span>
            </div>

            {/* Visor amplio con fondo dinámico e iluminación */}
            <div className="pokemon-viewport">
                <div className="viewport-ambient-light"></div>
                <div className="viewport-grid"></div>
                <Card.Img variant="top" src={image} className="pokemon-sprite" alt={name} />
            </div>

            <Card.Body className="pokedex-card-body">
                <div className="pokemon-meta-group">
                    <Card.Title className="pokemon-name">{name}</Card.Title>
                    <span className="pokemon-type-badge">{type}</span>
                </div>

                <div className="card-actions-group">
                    <NavLink to={`/detalle/${id}`} className="nav-link-btn">
                        <Button variant="primary" className="btn-cyber btn-details">
                            Ver detalles
                        </Button>
                    </NavLink>

                    {isFavorite !== undefined && (
                        <button
                            onClick={() => addFavorite(id)}
                            className={`btn-cyber ${!isFavorite ? "favorito" : "nofavorito"}`}
                        >
                            {!isFavorite ? "★ Agregar a Favoritos" : "✓ En Favoritos"}
                        </button>
                    )}
                </div>
            </Card.Body>
        </Card>
    )
}

export { CardPokemon }