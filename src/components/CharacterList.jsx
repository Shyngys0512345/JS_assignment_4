import React, { useState } from "react";
import CharacterCard from "./CharacterCard";
import "./CharacterList.css";

const CharacterList = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCharacters = async () => {
    setLoading(true);
    const response = await fetch("https://rickandmortyapi.com/api/character");
    const data = await response.json();
    setCharacters(data.results);
    setLoading(false);
  };

  return (
    <div className="character-list">
      <button onClick={fetchCharacters} disabled={loading}>
        {loading ? "Loading..." : "Load Characters"}
      </button>

      <ul>
        {characters.map((char) => (
          <CharacterCard key={char.id} character={char} />
        ))}
      </ul>
    </div>
  );
};

export default CharacterList;
