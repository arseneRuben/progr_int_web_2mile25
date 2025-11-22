function WeatherControls({ dispatch }) {
  return (
    <div>
      <button onClick={() => dispatch({ type: "START_RAIN" })}>
        Faire pleuvoir
      </button>

      <button onClick={() => dispatch({ type: "STOP_RAIN" })}>
        Arrêter la pluie
      </button>

      <button onClick={() => dispatch({ 
        type: "SET_TEMPERATURE",
        payload: 10 
      })}>
        Baisser à 10°C
      </button>

      <button onClick={() => dispatch({ type: "TOGGLE_WIND" })}>
        Basculer le vent
      </button>
    </div>
  );
}

export default WeatherControls;
