import React, { useRef } from "react";

const Counter = () => {
  console.log("Rendering. . .");

  let ref = useRef(0);

  const handleClick = () => {
    console.log((ref.current = ref.current + 1));
  };
  return (
    <div>
      <button onClick={handleClick}>Click Me </button>
    </div>
  );
};

export default Counter;
