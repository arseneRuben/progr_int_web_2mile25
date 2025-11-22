import React, { useState } from "react";

function Weather({ city, onRainChange }) {
  const [isRaining, setIsRaining] = useState(false);

  const toggleRain = () => {
    const newRainState = !isRaining;
    setIsRaining(newRainState);
    onRainChange(city, newRainState); // envoie les données au parent
  };

  return (
    <div>
      <h3>{city}</h3>
      <p>Pluie locale : {isRaining ? "🌧️ Oui" : "☀️ Non"}</p>
      <button onClick={toggleRain}>Toggle pluie</button>
    </div>
  );
}

export default Weather;
