import { useContext, useState } from "react"
import { Card } from "react-bootstrap"
import { Button } from "react-bootstrap"
import { NavLink } from "react-router"
import { PokemonContext } from "../Context/PokemonContext"
import './card.css'

const CardPokemon = ({ id, name, image, type, isFavorite }) => {
    const { addFavorite } = useContext(PokemonContext)

    return (
        <>
            <Card key={name} style={{ width: '18rem' }}>
                <Card.Img variant="top" src={image} />
                <Card.Body>
                    <Card.Title>{name}</Card.Title>
                    <Card.Text>
                        {type}
                    </Card.Text>
                    <NavLink to={`/detalle/${id}`}>
                        <Button variant="primary">Ver detalles</Button>
                    </NavLink>


                    {isFavorite != undefined && <button
                        onClick={() => {
                            addFavorite(id)
                        }}
                        variant="secondary"
                        className={`${!isFavorite ? "btn favorito" : 'btn nofavorito'}`}
                    >{!isFavorite ? "Agregar a Favoritos" : 'En Favoritos'}</button>
                    }

                </Card.Body>
            </Card>
        </>
    )
}

export { CardPokemon }