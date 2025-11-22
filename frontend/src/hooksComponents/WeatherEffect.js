import React, { useState, useEffect } from "react";

function WeatherEffect() {
  const [isRaining, setIsRaining] = useState(false);

  //  useEffect réagit aux changements de météo
  useEffect(() => {
    if (isRaining) {
      console.log(" Il commence à pleuvoir : j'ouvre mon parapluie.");
    } else {
      console.log(" Plus de pluie : je range mon parapluie.");
    }

    // 🧹 Effet de nettoyage si la météo change
    return () => {
      console.log(" (cleanup) La météo change, je me prépare à réagir à la nouvelle situation.");
    };
  }, [isRaining]); //  useEffect réagit SEULEMENT aux changements de pluie

  return (
    <div>
      <h2>Météo : {isRaining ? " Il pleut" : " Il fait beau"}</h2>
      <button onClick={() => setIsRaining(!isRaining)}>
        {isRaining ? "Arrêter la pluie" : "Faire pleuvoir"}
      </button>
    </div>
  );
}

export default WeatherEffect;
