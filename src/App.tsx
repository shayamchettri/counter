import { useState } from "react";
import Counter from "./components/Counter";

export default function App() {
  const [count, setCount] = useState(0);

  function handleDecrement() {
    if (count === 0) {
      return;
    }
    setCount(count - 1);
  }

  function handleIncrement() {
    setCount(count + 1);
  }

  return (
    <main className="app">
      <h1>Counter App</h1>

      <Counter
        count={count}
        handleDecrement={handleDecrement}
        handleIncrement={handleIncrement}
      />
    </main>
  );
}
