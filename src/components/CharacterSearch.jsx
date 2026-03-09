import React, { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard.jsx";

const API_URL = "https://rickandmortyapi.com/api/character/?name=";

const CharacterSearch = () => {
  const [searchValue, setSearchValue] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearchClick = () => {
    const trimmed = searchValue.trim();
    if (!trimmed) {
      setError("Escribe un nombre para buscar");
      setResults([]);
      setQuery("");
      return;
    }
    setError(null);
    setQuery(trimmed);
  };

  const handleClear = () => {
    setSearchValue("");
    setQuery("");
    setResults([]);
    setError(null);
    setLoading(false);
  };

  useEffect(() => {
    if (!query) return;

    let canceled = false;

    const fetchCharacters = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(API_URL + encodeURIComponent(query));

        if (!response.ok) {
          throw new Error("API error");
        }

        const data = await response.json();

        if (canceled) return;

        if (!data.results || data.results.length === 0) {
          setResults([]);
          setError("No se encontraron resultados");
        } else {
          setResults(data.results);
        }
      } catch (err) {
        if (canceled) return;
        setResults([]);
        setError("No se encontraron resultados");
      } finally {
        if (!canceled) {
          setLoading(false);
        }
      }
    };

    fetchCharacters();

    return () => {
      canceled = true;
    };
  }, [query]);

  const showNoResults =
    !loading && query && (error || (!error && results.length === 0));

  return (
    <div className="panel">
      <div className="search-controls">
        <input
          type="text"
          placeholder="Escribe un nombre (ej: rick)"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <button onClick={handleSearchClick}>Buscar</button>
        <button className="secondary" onClick={handleClear}>
          Limpiar resultados
        </button>
      </div>

      <div className="status">
        {loading && <p>Cargando…</p>}
        {!loading && !query && !results.length && !error && (
          <p>Escribe un nombre para buscar</p>
        )}
        {showNoResults && <p>No se encontraron resultados</p>}
      </div>

      {!loading && !error && results.length > 0 && (
        <p className="counter">Resultados: {results.length}</p>
      )}

      <div className="card-grid">
        {results.map((character) => (
          <CharacterCard
            key={character.id}
            image={character.image}
            name={character.name}
            species={character.species}
          />
        ))}
      </div>
    </div>
  );
};

export default CharacterSearch;

