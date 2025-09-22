// src/examples/UsersWithUseFetch.tsx
import React from "react";
import { useFetch } from "../hooks/useFetch";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UsersWithUseFetch(): React.ReactElement {
  const {
    data: users,
    loading,
    error
  } = useFetch<User[]>("https://jsonplaceholder.typicode.com/users");

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "1rem",
        marginBottom: "1rem"
      }}
    >
      <h3>Users (via useFetch)</h3>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {users && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.name} — {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
