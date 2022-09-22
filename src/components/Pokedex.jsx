import React from 'react';
import PropTypes from 'prop-types';
import Pokemon from './Pokemon';

class Pokedex extends React.Component {
  render() {
    const {
      pokemonList,
    } = this.props;

    return (
      <div>
        <h1>Pokédex</h1>
        <ul>
          { pokemonList.map((pokemon) => (
            <Pokemon
              key={ pokemon.id }
              pokemon={ pokemon }
            />
          )) }
        </ul>
      </div>
    );
  }
}

Pokedex.propTypes = {
  pokemonList: PropTypes.array,
}.isRequired;

Pokedex.defaultProps = {
  pokemonList: [],
};

export default Pokedex;
