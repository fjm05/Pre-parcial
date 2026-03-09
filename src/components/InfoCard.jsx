import React from "react";

const InfoCard = ({ title, description, onEdit, onDelete }) => {
  return (
    <article className="card info-card">
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-text">{description}</p>
      </div>
      <div className="card-actions">
        <button onClick={onEdit}>Editar</button>
        <button className="danger" onClick={onDelete}>
          Eliminar
        </button>
      </div>
    </article>
  );
};

export default InfoCard;

