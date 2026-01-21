import { createRoot } from "react-dom/client";
import Counter from "./page/Counter";

const el = document.getElementById("root");
const root = createRoot(el);

function Main() {
  return (
    <div>
      <Counter />
    </div>
  );
}

root.render(<Main />);
