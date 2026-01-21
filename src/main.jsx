import { useState } from "react";
import { createRoot } from "react-dom/client";

const el = document.getElementById("root");
const root = createRoot(el);

function Main() {
  const [count, setCount] = useState(0);

  function plus() {
    if (count < 10) return setCount(count + 1);
  }

  function minus() {
    if (count > 0) return setCount(count - 1);
  }

  return (
    <div>
      <button onClick={minus}>-</button>
      <span>{count}</span>
      <button onClick={plus}>+</button>
    </div>
  );
}

root.render(<Main />);
