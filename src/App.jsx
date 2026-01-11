import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1 className="title">🌈 Colorful Counter App</h1>

      <div className="counter-box">
        <h2 className="count">{count}</h2>
      </div>

      <div className="buttons">
        <button className="btn increment" onClick={() => setCount(count + 1)}>
          ➕ Increment
        </button>

        <button className="btn decrement" onClick={() => setCount(count - 1)}>
          ➖ Decrement
        </button>

        <button className="btn reset" onClick={() => setCount(0)}>
          🔄 Reset
        </button>
      </div>

      <p className="info">
        This counter uses <b>React useState()</b> hook to manage state.
      </p>
    </div>
  );
}

export default App;
