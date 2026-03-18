import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <h1>Counter App</h1>

      <button
        className="increment"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
<p>Count: {count}</p>
      <button
        className="decrement"
        onClick={() => setCount(count - 1)}
      >
        Decrement
      </button>
    </div>
  );
};

export default App;