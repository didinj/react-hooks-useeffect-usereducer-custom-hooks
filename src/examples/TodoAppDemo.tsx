// src/examples/TodoAppDemo.tsx
import React, { useReducer, useEffect } from "react";
import { useFetch } from "../hooks/useFetch";
import { useForm } from "../hooks/useForm";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

type Action =
  | { type: "initialize"; todos: Todo[] }
  | { type: "add"; text: string }
  | { type: "toggle"; id: number }
  | { type: "remove"; id: number };

function todoReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "initialize":
      return action.todos;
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

export default function TodoAppDemo(): React.ReactElement {
  const {
    data: fetchedTodos,
    loading,
    error
  } = useFetch<Todo[]>("https://jsonplaceholder.typicode.com/todos?_limit=5");

  const [todos, dispatch] = useReducer(todoReducer, []);
  const { values, handleChange, reset } = useForm<{ todo: string }>({
    todo: ""
  });

  // Initialize todos when fetched
  useEffect(() => {
    if (fetchedTodos) {
      // Only take first 5 todos for demo
      const initialTodos = fetchedTodos.map((t) => ({
        id: t.id,
        text: t.text,
        completed: t.completed
      }));
      dispatch({ type: "initialize", todos: initialTodos });
    }
  }, [fetchedTodos]);

  const handleAdd = () => {
    if (values.todo.trim()) {
      dispatch({ type: "add", text: values.todo.trim() });
      reset();
    }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: "1rem" }}>
      <h3>Todo App Demo</h3>

      {loading && <p>Loading todos...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          name="todo"
          value={values.todo}
          onChange={handleChange}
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
              cursor: "pointer",
              marginBottom: "0.5rem"
            }}
            onClick={() => dispatch({ type: "toggle", id: todo.id })}
          >
            {todo.text}
            <button
              style={{ marginLeft: "1rem" }}
              onClick={(e) => {
                e.stopPropagation();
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
