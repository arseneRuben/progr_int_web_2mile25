import React, { useContext } from "react";
import { WeatherContext } from "./WeatherContext";

function WeatherController() {
  const { isRaining, toggleWeather } = useContext(WeatherContext);

  return (
    <button onClick={toggleWeather}>
      {isRaining ? "Arrêter la pluie" : "Faire pleuvoir"}
    </button>
  );
}

export default WeatherController;
