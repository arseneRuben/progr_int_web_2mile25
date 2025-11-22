import React, { useContext } from "react";
import { WeatherContext } from "./WeatherContext";
// Un composant qui lit la météo (etudiant 1)
function WeatherDisplay() {
  const { isRaining } = useContext(WeatherContext);

  return (
    <h2>
      Météo actuelle : {isRaining ? "🌧️ Il pleut" : "☀️ Il fait beau"}
    </h2>
  );
}

export default WeatherDisplay;
