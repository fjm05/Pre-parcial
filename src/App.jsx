import React from "react";
import CharacterSearch from "./components/CharacterSearch.jsx";
import CardManager from "./components/CardManager.jsx";

const App = () => {
  return (
    <div className="app">
      <h1 className="app-title">Pre-Parciales React</h1>

      <section className="section">
        <h2>Pre-Parcial 1 — Character Search</h2>
        <CharacterSearch />
      </section>

      <section className="section">
        <h2>Pre-Parcial 2 — CRUD Local con Formulario</h2>
        <CardManager />
      </section>
    </div>
  );
};

export default App;

