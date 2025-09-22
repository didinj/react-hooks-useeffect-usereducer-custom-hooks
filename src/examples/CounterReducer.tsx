// src/examples/CounterReducer.tsx
import React, { useReducer } from "react";

// define action types
type Action = { type: "increment" } | { type: "decrement" } | { type: "reset" };

// define state type
interface State {
  count: number;
}

// reducer function
function counterReducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}

export default function CounterReducer(): React.ReactElement {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "1rem",
        marginBottom: "1rem"
      }}
    >
      <h3>Counter with useReducer</h3>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>
        + Increment
      </button>{" "}
      <button onClick={() => dispatch({ type: "decrement" })}>
        - Decrement
      </button>{" "}
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}
