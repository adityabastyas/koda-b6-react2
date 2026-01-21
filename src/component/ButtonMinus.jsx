function ButtonMinus(props) {
  return (
    <button
      onClick={props.onClick}
      className='bg-black text-amber-50
        w-20 h-20
        rounded-2xl
        text-6xl font-semibold
        cursor-pointer
         '
    >
      {props.children}
    </button>
  );
}

export default ButtonMinus;
