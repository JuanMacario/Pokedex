import { useContext, useEffect, useState } from "react"
import { PokemonContext } from "../Context/PokemonContext"
import { useParams } from "react-router"
import "./detallePokemon.css"


function DetallePokemon() {

    const { getDetailPokemon } = useContext(PokemonContext)
    const [pokemon, setPokemon] = useState({})
    const { id } = useParams()

    useEffect(() => {
        const getData = async () => {
            let response = await getDetailPokemon(id)
            setPokemon(response)
        }

        getData()
    }, [id, getDetailPokemon])

    const imgSrc =
        pokemon.sprites?.other?.dream_world?.front_default || pokemon.sprites?.front_default || ""

    const primaryType = pokemon.types?.[0]?.type?.name

    return (
        <div className="detalle-page-wrapper">
            {Object.keys(pokemon).length === 0 ? (
                <div className="fullscreen-loading">
                    <div className="loading-orbit"></div>
                    <h2>CARGANDO REGISTRO COMPLETO...</h2>
                    <p>Estableciendo enlace con la base de datos de especímenes</p>
                </div>
            ) : (
                <div className="specimen-dashboard">

                    {/* Header Superior del Dashboard */}
                    <header className="dashboard-header">
                        <div className="header-left">
                            <span className="terminal-badge">SYS_CONSOLE // v3.08</span>
                            <h1 className="specimen-title">{pokemon.name}</h1>
                        </div>
                        <div className="header-right">
                            <span className="specimen-id-badge">ID #{String(pokemon.id).padStart(4, '0')}</span>
                            <span className="status-pill online">
                                <span className="pulse-dot"></span> EN LÍNEA
                            </span>
                        </div>
                    </header>

                    {/* Grid Principal a Pantalla Completa */}
                    <main className="dashboard-grid">

                        {/* Panel Izquierdo: Render y Datos Biométricos */}
                        <section className="panel panel-visual">
                            <div className="panel-header">
                                <h3>VISOR DE ESPÉCIMEN</h3>
                                <span className="panel-tag">CAM_01</span>
                            </div>

                            <div className="specimen-viewport">
                                <div className="viewport-grid-bg"></div>
                                {imgSrc ? (
                                    <img src={pokemon.sprites.other.home.front_default} alt={pokemon.name} className="specimen-render" />
                                ) : (
                                    <div className="no-render">SIN RENDER TRIDIMENSIONAL</div>
                                )}
                            </div>

                            <div className="biometric-row">
                                <div className="bio-card">
                                    <span className="bio-label">ALTURA</span>
                                    <span className="bio-value">{(pokemon.height / 10).toFixed(1)} M</span>
                                </div>
                                <div className="bio-card">
                                    <span className="bio-label">PESO</span>
                                    <span className="bio-value">{(pokemon.weight / 10).toFixed(1)} KG</span>
                                </div>
                                <div className="bio-card">
                                    <span className="bio-label">EXP BASE</span>
                                    <span className="bio-value">{pokemon.base_experience || 'N/A'} XP</span>
                                </div>
                            </div>
                        </section>

                        {/* Panel Central: Tipos y Clasificación */}
                        <section className="panel panel-classification">
                            <div className="panel-header">
                                <h3>CLASIFICACIÓN Y ELEMENTOS</h3>
                                <span className="panel-tag">TYPE_MOD</span>
                            </div>

                            <div className="types-container">
                                <span className="sub-label">ELEMENTOS ASIGNADOS</span>
                                <div className="type-chips">
                                    {pokemon.types?.map((t, i) => (
                                        <div key={i} className={`type-chip type-${t.type.name}`}>
                                            <span className="chip-icon">◈</span>
                                            <span className="chip-text">{t.type.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="abilities-container">
                                <span className="sub-label">HABILIDADES DETECTADAS</span>
                                <div className="abilities-list">
                                    {pokemon.abilities?.map((a, i) => (
                                        <div key={i} className="ability-pill">
                                            {a.ability.name.replace('-', ' ')}
                                            {a.is_hidden && <span className="hidden-badge">OCULTA</span>}
                                        </div>
                                    )) || <p className="no-data">Sin datos de habilidades</p>}
                                </div>
                            </div>
                        </section>

                        {/* Panel Derecho: Gráfica de Estadísticas y Rendimiento */}
                        <section className="panel panel-stats">
                            <div className="panel-header">
                                <h3>ESTADÍSTICAS COMBATIVAS</h3>
                                <span className="panel-tag">PERFORMANCE</span>
                            </div>

                            <div className="stats-list">
                                {pokemon.stats?.map((s) => {
                                    const statPercent = Math.min(Math.round((s.base_stat / 255) * 100), 100);
                                    return (
                                        <div className="stat-row" key={s.stat.name}>
                                            <div className="stat-info">
                                                <span className="stat-label">{s.stat.name.replace('-', ' ')}</span>
                                                <span className="stat-number">{s.base_stat}</span>
                                            </div>
                                            <div className="stat-track">
                                                <div
                                                    className="stat-bar-fill"
                                                    style={{ width: `${statPercent}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                    </main>
                </div>
            )}
        </div>
    )
}

export { DetallePokemon }