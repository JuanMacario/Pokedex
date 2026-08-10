import React from 'react';

export default function PokemonLoader() {
    return (
        <div className="pokemon-loader-container">
            {/* Círculo de escáner en movimiento */}
            <div className="hitech-spinner">
                <div className="spinner-ring"></div>
                <div className="spinner-core"></div>
            </div>

            {/* Texto de estado de carga */}
            <div className="loader-text-group">
                <span className="loader-title">CONECTANDO A LA BASE DE LA POKEDEX...</span>
            </div>

            {/* Barra de progreso animada */}
            <div className="loader-bar-wrapper">
                <div className="loader-bar-fill"></div>
            </div>
        </div>
    );
}