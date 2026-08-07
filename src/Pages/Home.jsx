import { NavLink } from "react-router"
import { Button } from "react-bootstrap"

const Home = () => {
    return (
        <>
            <h1>Bienvenidos a Pantalla Principal</h1>
            <NavLink to="/personajes" className="btn btn-primary" >Ir al catalago </NavLink>
            <NavLink to={'/favorites'} className="btn btn-secondary">Ir a mis favoritos</NavLink>
        </>
    )
}

export { Home }