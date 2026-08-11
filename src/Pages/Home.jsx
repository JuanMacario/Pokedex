import React from 'react';
import { NavLink } from 'react-router';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './home.css';

function Home() {
    // Datos simulados del espécimen destacado (puedes pasarlo por props o fetch)
    const featuredPokemon = {
        id: "6",
        name: "CHARIZARD",
        types: ["FUEGO", "VOLADOR"],
        habitat: "Montañas",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
        powerLevel: "84%"
    };

    return (
        <div className="home-page-wrapper">
            <Container className="home-content">

                {/* Banner Principal / Panel de Control de la Pokedex */}
                <section className="home-hero-panel">

                    {/* Lentes e Indicadores de Hardware Pokédex */}
                    <div className="pokedex-hardware-bar">
                        <div className="pokedex-lenses">
                            <span className="lens-main-blue"></span>
                            <div className="mini-lenses">
                                <span className="lens-red"></span>
                                <span className="lens-yellow"></span>
                                <span className="lens-green"></span>
                            </div>
                        </div>
                        <div className="system-coordinates">
                            <span className="live-pill">
                                <span className="pulse-dot"></span> BASE DE DATOS ACTIVA
                            </span>
                        </div>
                    </div>

                    <div className="hero-body">
                        <h1 className="hero-title">
                            TERMINAL CENTRAL DE <span>ANÁLISIS POKÉMON</span>
                        </h1>

                        <p className="hero-description">
                            Punto de acceso principal a la Red Nacional de Especímenes. Consulta la
                            base de datos biológica, analiza atributos de combate en tiempo real y gestiona
                            tu escuadra táctica de favoritos.
                        </p>

                        {/* Acciones Rápidas */}
                        <div className="home-actions">
                            <NavLink to="/personajes" className="btn btn-primary btn-cyber-action">
                                <span className="btn-icon">⚡</span>
                                <span>Explorar Catálogo</span>
                            </NavLink>
                            <NavLink to="/favoritos" className="btn btn-secondary btn-cyber-action">
                                <span className="btn-icon">★</span>
                                <span>Mis Favoritos</span>
                            </NavLink>
                        </div>
                    </div>

                    {/* Módulo de Métricas Rápidas en la Home */}
                    <div className="home-metrics-row">
                        <div className="metric-box">
                            <span className="metric-value">1000+</span>
                            <span className="metric-label">ESPECÍMENES</span>
                        </div>
                        <div className="metric-divider"></div>
                        <div className="metric-box">
                            <span className="metric-value">18</span>
                            <span className="metric-label">TIPOS ELEMENTALES</span>
                        </div>
                        <div className="metric-divider"></div>
                        <div className="metric-box">
                            <span className="metric-value">ONLINE</span>
                            <span className="metric-label">ESTADO DE RED</span>
                        </div>
                    </div>

                    {/* NUEVO: MÓDULO POKÉMON DESTACADO / DEL DÍA */}
                    <div className="featured-specimen-container">
                        <div className="featured-header">
                            <div className="featured-tag-wrap">
                                <span className="pulse-icon">📡</span>
                                <span className="featured-title-text">ESPÉCIMEN DE LA JORNADA</span>
                            </div>
                            <span className="specimen-id-badge">REG_ID #{featuredPokemon.id}</span>
                        </div>

                        <div className="featured-card-body">
                            {/* Proyector / Cámara Holo */}
                            <div className="specimen-display">
                                <div className="scan-line"></div>
                                <div className="holo-grid-bg"></div>
                                <img
                                    src={featuredPokemon.image}
                                    alt={featuredPokemon.name}
                                    className="specimen-image"
                                />
                            </div>

                            {/* Información Teleimétrica */}
                            <div className="specimen-info">
                                <div className="specimen-name-row">
                                    <h3 className="specimen-name">{featuredPokemon.name}</h3>
                                    <span className="habitat-tag">{featuredPokemon.habitat}</span>
                                </div>

                                <div className="specimen-types">
                                    {featuredPokemon.types.map((type, index) => (
                                        <span key={index} className="type-pill">{type}</span>
                                    ))}
                                </div>

                                <div className="specimen-telemetry">
                                    <div className="telemetry-bar-header">
                                        <span>NIVEL DE AMENAZA / PODER</span>
                                        <span className="telemetry-val">{featuredPokemon.powerLevel}</span>
                                    </div>
                                    <div className="telemetry-bar-bg">
                                        <div className="telemetry-bar-fill" style={{ width: featuredPokemon.powerLevel }}></div>
                                    </div>
                                </div>

                                <div className="specimen-action-row">
                                    <NavLink to={`/detalle/${featuredPokemon.id}`} className="btn-analyze">
                                        🔍 ANALIZAR EXPEDIENTE COMPLETO
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                    </div>

                </section>

                {/* Módulos de Acceso / Características */}
                <Row className="home-features-grid g-4">
                    <Col md={6}>
                        <Card className="feature-card">
                            <Card.Body>
                                <div className="feature-card-header">
                                    <div className="feature-icon-badge">🔍</div>
                                    <span className="feature-tag">MOD_01</span>
                                </div>
                                <Card.Title className="feature-title">CATÁLOGO DE ESPECIES</Card.Title>
                                <Card.Text className="feature-text">
                                    Exploración de la base de datos completa. Incluye filtros rápidos por
                                    nombre, inspección gráfica y despliegue de atributos elementales.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={6}>
                        <Card className="feature-card">
                            <Card.Body>
                                <div className="feature-card-header">
                                    <div className="feature-icon-badge">★</div>
                                    <span className="feature-tag">MOD_02</span>
                                </div>
                                <Card.Title className="feature-title">REGISTRO DE FAVORITOS</Card.Title>
                                <Card.Text className="feature-text">
                                    Almacenamiento directo en el módulo de memoria táctica. Accede de forma
                                    inmediata a los especímenes guardados para comparación de estadísticas.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

            </Container>
        </div>
    );
}

export { Home };