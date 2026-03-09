import React, { useState } from "react";
import InfoCard from "./InfoCard.jsx";

const initialCards = [
  {
    id: 1,
    title: "Card inicial 1",
    description: "Descripción de ejemplo 1",
  },
  {
    id: 2,
    title: "Card inicial 2",
    description: "Descripción de ejemplo 2",
  },
  {
    id: 3,
    title: "Card inicial 3",
    description: "Descripción de ejemplo 3",
  },
];

const CardManager = () => {
  const [cards, setCards] = useState(initialCards);
  const [form, setForm] = useState({ title: "", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm({ title: "", description: "" });
    setEditingId(null);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = form.title.trim();
    const trimmedDesc = form.description.trim();

    if (!trimmedTitle || !trimmedDesc) {
      setError("Título y descripción son obligatorios");
      return;
    }

    if (editingId === null) {
      // Create
      const nextId = cards.length
        ? Math.max(...cards.map((c) => c.id)) + 1
        : 1;

      const newCard = {
        id: nextId,
        title: trimmedTitle,
        description: trimmedDesc,
      };

      setCards((prev) => [...prev, newCard]);
      resetForm();
    } else {
      // Update
      setCards((prev) =>
        prev.map((card) =>
          card.id === editingId
            ? { ...card, title: trimmedTitle, description: trimmedDesc }
            : card
        )
      );
      resetForm();
    }
  };

  const handleEdit = (card) => {
    setForm({ title: card.title, description: card.description });
    setEditingId(card.id);
    setError("");
  };

  const handleDelete = (id) => {
    setCards((prev) => prev.filter((card) => card.id !== id));

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="panel">
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            Título
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
            />
          </label>
        </div>
        <div className="form-row">
          <label>
            Descripción
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
            />
          </label>
        </div>

        {error && <p className="error">{error}</p>}

        <div className="form-actions">
          <button type="submit">
            {editingId === null ? "Agregar" : "Guardar cambios"}
          </button>
          {editingId !== null && (
            <button
              type="button"
              className="secondary"
              onClick={resetForm}
            >
              Cancelar edición
            </button>
          )}
        </div>

        <p className="counter">Total de cards: {cards.length}</p>
      </form>

      <div className="card-grid">
        {cards.map((card) => (
          <InfoCard
            key={card.id}
            title={card.title}
            description={card.description}
            onEdit={() => handleEdit(card)}
            onDelete={() => handleDelete(card.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default CardManager;

