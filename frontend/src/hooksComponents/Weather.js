import React, { useState } from "react";

function Weather() {
  console.log(" Le composant se re-render (il vérifie la météo)");

  const [isRaining, setIsRaining] = useState(false);

  const toggleRain = () => {
    setIsRaining(!isRaining);
  };

  return (
    <div>
      <h2>Météo actuelle : {isRaining ? " Il pleut" : "Il fait beau"}</h2>

      <button onClick={toggleRain}>
        {isRaining ? "Arrêter la pluie" : "Faire pleuvoir"}
      </button>
    </div>
  );
}

export default Weather;
