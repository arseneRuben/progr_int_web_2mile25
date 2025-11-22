function TemperatureDisplay({ temperature }) {
  return (
    <p>Température actuelle : {temperature}°C</p>
  );
}

// Utilisation dans App.js
function App() {
  return <TemperatureDisplay temperature={22} />;
}

// temperature = prop → fixée par le parent

// Le composant ne peut pas la changer

// Si le parent change la valeur, le composant se re-render