import React, { useState } from "react";
import Weather from "./Weather";

function ParentApp() {
  const [rainCities, setRainCities] = useState([]);

  const handleRainChange = (city, isRaining) => {
    setRainCities(prev => {
      if (isRaining) {
        return [...prev, city]; // ajoute la ville
      } else {
        return prev.filter(c => c !== city); // retire la ville
      }
    });
  };

  return (
    <div>
      <h2>Villes où il pleut : {rainCities.join(", ") || "Aucune"}</h2>
      <Weather city="Paris" onRainChange={handleRainChange} />
      <Weather city="Londres" onRainChange={handleRainChange} />
    </div>
  );
}

export default ParentApp;
