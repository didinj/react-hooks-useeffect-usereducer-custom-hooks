// src/examples/CleanupExample.tsx
import React, { useEffect, useState } from "react";

export default function CleanupExample(): React.ReactElement {
  const [mouseX, setMouseX] = useState<number>(0);
  const [seconds, setSeconds] = useState<number>(0);

  // event listener (mount -> add, cleanup -> remove)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMouseX(e.clientX);
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []); // empty deps -> add once, remove on unmount

  // interval example (use functional update to avoid stale closure)
  useEffect(() => {
    const id = window.setInterval(() => {
      setSeconds((s) => s + 1); // functional update avoids stale state
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div style={{ border: "1px solid #ddd", padding: "1rem" }}>
      <h3>Cleanup: event listeners & timers</h3>
      <p>Mouse X: {mouseX}</p>
      <p>Seconds since mount: {seconds}</p>
    </div>
  );
}
