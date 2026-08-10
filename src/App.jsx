import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import { Home } from './Pages/Home'
import { Personajes } from './Pages/Personajes'
import { PokemonProvider } from './Context/PokemonContext'
import { DetallePokemon } from './Pages/DetallePokemon'
import { Favorites } from './Pages/favoritos'

function App() {

  return (
    <>
      <BrowserRouter>
        <PokemonProvider>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/personajes' element={<Personajes />} />
            <Route path='/detalle/:id' element={<DetallePokemon />} />
            <Route path='/favoritos' element={<Favorites />} />
          </Routes>
        </PokemonProvider>
      </BrowserRouter>
    </>
  )
}

export default App
