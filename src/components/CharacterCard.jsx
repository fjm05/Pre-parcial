import React from "react";

const CharacterCard = ({ image, name, species }) => {
  return (
    <article className="card character-card">
      <img className="card-image" src={image} alt={name} />
      <div className="card-body">
        <h3 className="card-title">{name}</h3>
        <p className="card-text">{species}</p>
      </div>
    </article>
  );
};

export default CharacterCard;

