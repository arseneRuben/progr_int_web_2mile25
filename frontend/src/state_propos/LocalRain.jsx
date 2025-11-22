import React, { useState } from "react";

function LocalRain() {
  const [isRaining, setIsRaining] = useState(false);

  return (
    <div>
      <h3>Pluie locale : {isRaining ? "🌧️ Oui" : "☀️ Non"}</h3>
      <button onClick={() => setIsRaining(!isRaining)}>
        Toggle pluie
      </button>
    </div>
  );
}

export default LocalRain;
