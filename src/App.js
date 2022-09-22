import React from 'react';
import './App.css';
import Pokedex from './components/Pokedex';
import pokemons from './data';

function App() {
  return (
    <div>
      <Pokedex
        pokemonList={ pokemons }
      />
    </div>
  );
}

export default App;
