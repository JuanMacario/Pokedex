import { Card } from "react-bootstrap"
import { Button } from "react-bootstrap"

const CardPokemon = ({ name, image, type }) => {


    return (
        <>
            <Card key={name} style={{ width: '18rem' }}>
                <Card.Img variant="top" src={image} />
                <Card.Body>
                    <Card.Title>{name}</Card.Title>
                    <Card.Text>
                        {type}
                    </Card.Text>
                    <Button variant="primary">Ver detalles</Button>
                    <Button variant="secondary">Agregar a Favoritos</Button>
                </Card.Body>
            </Card>
        </>
    )
}

export { CardPokemon }