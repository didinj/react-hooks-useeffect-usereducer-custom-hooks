// import React from "react";
// import BasicEffect from "./examples/BasicEffect";
// import FetchUsersExample from "./examples/FetchUsersExample";
// import CleanupExample from "./examples/CleanupExample";

// export default function App(): React.ReactElement {
//   return (
//     <div style={{ padding: "2rem" }}>
//       <h1>Mastering React Hooks</h1>
//       <BasicEffect />
//       <FetchUsersExample />
//       <CleanupExample />
//     </div>
//   );
// }
import React from "react";
import TodoAppDemo from "./examples/TodoAppDemo";

export default function App(): React.ReactElement {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Mastering React Hooks</h1>
      <TodoAppDemo />
    </div>
  );
}
