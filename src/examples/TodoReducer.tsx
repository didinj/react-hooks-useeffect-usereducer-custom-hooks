// src/examples/TodoReducer.tsx
import React, { useReducer, useState } from "react";

// types
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

type Action =
  | { type: "add"; text: string }
  | { type: "toggle"; id: number }
  | { type: "remove"; id: number };

function todoReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "add":
      return [
        ...state,
        { id: Date.now(), text: action.text, completed: false }
      ];
    case "toggle":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
      );
    case "remove":
      return state.filter((todo) => todo.id !== action.id);
    default:
      return state;
  }
}

export default function TodoReducer(): React.ReactElement {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [input, setInput] = useState<string>("");

  const handleAdd = () => {
    if (input.trim()) {
      dispatch({ type: "add", text: input.trim() });
      setInput("");
    }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: "1rem" }}>
      <h3>Todo List with useReducer</h3>
      <div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a todo"
        />
        <button onClick={handleAdd}>Add</button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer"
            }}
            onClick={() => dispatch({ type: "toggle", id: todo.id })}
          >
            {todo.text}
            <button
              style={{ marginLeft: "1rem" }}
              onClick={(e) => {
                e.stopPropagation(); // prevent toggle
                dispatch({ type: "remove", id: todo.id });
              }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
