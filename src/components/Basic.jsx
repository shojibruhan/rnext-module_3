import React, { useRef } from "react";

const Basic = () => {
  const myRef = useRef(null);

  const handleClick = () => {
    console.log(myRef.current);
    myRef.current.textContent = "Hello World";
  };
  return (
    <>
      <div ref={myRef}>Helllooo</div>
      <button onClick={handleClick}>Scroll to div</button>
    </>
  );
};

export default Basic;
