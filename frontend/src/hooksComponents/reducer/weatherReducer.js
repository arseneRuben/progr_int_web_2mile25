export function weatherReducer(state, action) {
  switch (action.type) {
    case "START_RAIN":
      return { ...state, isRaining: true };

    case "STOP_RAIN":
      return { ...state, isRaining: false };

    case "SET_TEMPERATURE":
      return { ...state, temperature: action.payload };

    case "TOGGLE_WIND":
      return { ...state, wind: !state.wind };

    default:
      return state;
  }
}
