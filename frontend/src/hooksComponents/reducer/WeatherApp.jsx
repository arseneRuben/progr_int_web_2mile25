import { useReducer } from "react";
import { weatherReducer } from "./weatherReducer";
import { initialWeather } from "./initialWeather";
import WeatherDisplay from "./WeatherDisplay";
import WeatherControls from "./WeatherControl";
;

function WeatherApp() {
  const [state, dispatch] = useReducer(weatherReducer, initialWeather);

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc" }}>
      <WeatherDisplay weather={state} />
      <WeatherControls dispatch={dispatch} />
    </div>
  );
}

export default WeatherApp;
