// src/examples/SignupForm.tsx
import React from "react";
import { useForm } from "../hooks/useForm";

interface FormData {
  name: string;
  email: string;
  subscribe: boolean;
}

export default function SignupForm(): React.ReactElement {
  const { values, handleChange, reset } = useForm<FormData>({
    name: "",
    email: "",
    subscribe: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(JSON.stringify(values, null, 2));
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ddd",
        padding: "1rem",
        marginBottom: "1rem"
      }}
    >
      <h3>Signup Form (via useForm)</h3>
      <div>
        <label>
          Name:{" "}
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
          />
        </label>
      </div>
      <div>
        <label>
          Email:{" "}
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
          />
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            name="subscribe"
            checked={values.subscribe}
            onChange={handleChange}
          />{" "}
          Subscribe to newsletter
        </label>
      </div>
      <button type="submit">Submit</button>{" "}
      <button type="button" onClick={reset}>
        Reset
      </button>
    </form>
  );
}
