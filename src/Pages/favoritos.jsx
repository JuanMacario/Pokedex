import React, { useContext } from 'react';
import { NavLink } from 'react-router';
import { CardPokemon } from '../Components/Card-Pokemon';
import './favoritos.css';
import { PokemonContext } from '../Context/PokemonContext';

export default function Favorites() {
    const { favorites } = useContext(PokemonContext)

    return (
        <div className="page-pokemon">
            {/* Sección de Encabezado de Favoritos */}
            <section className="buscador-Pokemon favorites-header-panel">
                <div className="buscador-Pokemon-header">
                    <div>
                        <span className="terminal-badge">SYS_MODULE // FAVORITES_REGISTRY</span>
                        <h2>Colección de Favoritos</h2>
                        <p>Especímenes guardados para análisis rápido y consulta de combate.</p>
                    </div>
                    <NavLink to="/personajes" className="btn-back-nav">
                        <span className="back-arrow">←</span>
                        <span>VOLVER AL CATÁLOGO</span>
                    </NavLink>
                    <div className="favorites-counter-badge">
                        <span className="counter-number">{favorites.length}</span>
                        <span className="counter-label">REGISTRADOS</span>
                    </div>
                </div>
            </section>

            {/* Grid de Cards o Estado Vacío */}
            <div className="contenedor-Pokemon">
                {favorites.length === 0 ? (
                    <div className="empty-favorites-container">
                        <div className="empty-icon">★</div>
                        <h3>NO HAY FAVORITOS REGISTRADOS</h3>
                        <p>Aún no has agregado especímenes a tu lista de consulta rápida.</p>
                        <NavLink to="/personajes" className="btn btn-primary btn-cyber-action">
                            Explorar Catálogo
                        </NavLink>
                    </div>
                ) : (
                    favorites.map((pokemon) => (
                        <CardPokemon key={pokemon.name} {...pokemon} />
                    ))
                )}
            </div>
        </div>
    );
}