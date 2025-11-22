import React, { useState } from "react";
import { WeatherContext } from "./WeatherContext";
// Ici, le Provider contrôle le ciel (météo globale)
//Tous les habitants (composants) vivent sous ce ciel.
function WeatherProvider({ children }) {
  const [isRaining, setIsRaining] = useState(false);

  const toggleWeather = () => setIsRaining(prev => !prev);

  return (
    <WeatherContext.Provider value={{ isRaining, toggleWeather }}>
      {children}
    </WeatherContext.Provider>
  );
}

export default WeatherProvider;