// src/examples/BasicEffect.tsx
import React, { useEffect, useState } from "react";

export default function BasicEffect(): React.ReactElement {
  const [count, setCount] = useState<number>(0);
  const [show, setShow] = useState<boolean>(true);

  // runs on mount and whenever `count` changes
  useEffect(() => {
    console.log("Effect: mounted or count changed ->", count);

    // optional cleanup (runs before next effect / on unmount)
    return () => {
      console.log("Cleanup for count effect. previous count ->", count);
    };
  }, [count]);

  // runs only once (mount)
  useEffect(() => {
    console.log("Mount-only effect");
  }, []);

  // no dependency array -> runs after every render (use with caution)
  useEffect(() => {
    console.log("Runs after every render");
  });

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "1rem",
        marginBottom: "1rem"
      }}
    >
      <h3>Basic useEffect</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>{" "}
      <button onClick={() => setShow((s) => !s)}>
        {show ? "Hide" : "Show"}
      </button>
      {show && (
        <p>Toggle to see mount/unmount behavior of nested components.</p>
      )}
    </div>
  );
}
