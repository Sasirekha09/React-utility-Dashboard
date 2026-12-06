import React, { useState } from "react";
import "./App.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="card counter-card">
      <h2>🔢 Counter</h2>

      <div className="number">{count}</div>

      {count === 0 && (
        <p className="message">
          Minimum limit reached
        </p>
      )}

      <div className="buttons">
        <button onClick={() => setCount(count + 1)}>
          Increment
        </button>

        <button
          onClick={() => setCount(Math.max(0, count - 1))}
          disabled={count === 0}
        >
          Decrement
        </button>

        <button
          className="reset"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </section>
  );
}

function RandomNumberGenerator() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateNumber = () => {
    const number = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(number);
  };

  return (
    <section className="card random-card">
      <h2>🎲 Random Number Generator</h2>

      <div className="number">
        {randomNumber !== null ? randomNumber : "--"}
      </div>

      <p className="message">
        {randomNumber === null
          ? "No number generated yet"
          : "Your random number is ready!"}
      </p>

      <button onClick={generateNumber}>
        Generate Random Number
      </button>
    </section>
  );
}

function App() {
  return (
    <main className="container">
      <h1>React Utility Dashboard</h1>
      <p className="subtitle">
        Practice React state and event handling
      </p>

      <div className="features">
        <Counter />
        <RandomNumberGenerator />
      </div>
    </main>
  );
}

export default App;
    