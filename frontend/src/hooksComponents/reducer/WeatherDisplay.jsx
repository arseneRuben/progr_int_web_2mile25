function WeatherDisplay({ weather }) {
  return (
    <div>
      <h2>Météo actuelle</h2>
      <p>Pluie : {weather.isRaining ? "🌧️ Oui" : "☀️ Non"}</p>
      <p>Température : {weather.temperature}°C</p>
      <p>Vent : {weather.wind ? "💨 Oui" : "🌬️ Non"}</p>
    </div>
  );
}

export default WeatherDisplay;
