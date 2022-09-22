import React from 'react';
import PropTypes from 'prop-types';

class Pokemon extends React.Component {
  render() {
    const {
      pokemon,
    } = this.props;

    return (
      <li>
        <p>{ pokemon.name }</p>
        <p>{ pokemon.type }</p>
        <p>
          {`${pokemon.averageWeight.value} 
          ${pokemon.averageWeight.measurementUnit}`}
        </p>
        <img src={ pokemon.image } alt={ pokemon.name } />
      </li>
    );
  }
}

Pokemon.propTypes = {
  pokemon: PropTypes.object,
}.isRequired;

export default Pokemon;
