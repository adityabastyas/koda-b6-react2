import { useState } from "react";
import ButtonPlus from "../component/ButtonPlus";
import ButtonMinus from "../component/ButtonMinus";
import Number from "../component/Number";

function Counter() {
  const [count, setCount] = useState(0);

  function plus() {
    if (count < 10) {
      return setCount(count + 1);
    }
  }

  function minus() {
    if (count > 0) {
      return setCount(count - 1);
    }
  }

  return (
    <div className='flex  justify-center items-center mt-8 gap-5'>
      <ButtonMinus onClick={minus}>-</ButtonMinus>
      <Number>{count}</Number>
      <ButtonPlus onClick={plus}>+</ButtonPlus>
    </div>
  );
}

export default Counter;
