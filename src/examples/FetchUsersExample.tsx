// src/examples/FetchUsersExample.tsx
import React, { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function FetchUsersExample(): React.ReactElement {
  const [users, setUsers] = useState<User[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: User[] = await res.json();
        setUsers(data);
      } catch (err: any) {
        if (err.name === "AbortError") {
          // fetch aborted — expected on unmount
          console.log("Fetch aborted");
        } else {
          setError(err.message || "Unknown error");
        }
      } finally {
        setLoading(false);
      }
    }

    load();

    // cleanup: abort fetch if component unmounts
    return () => controller.abort();
  }, []); // empty deps -> run once on mount

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "1rem",
        marginBottom: "1rem"
      }}
    >
      <h3>Fetching data (useEffect + AbortController)</h3>
      {loading && <p>Loading users…</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {users && (
        <ul>
          {users.map((u) => (
            <li key={u.id}>
              {u.name} — {u.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
