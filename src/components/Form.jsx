import React, { useRef } from "react";
import Myinput from "./Myinput";

const Form = () => {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();
  };
  return (
    <div>
      <Myinput type="text" placeholder="Enter Focus Mood" ref={inputRef} />
      <br />
      <br />
      <button onClick={handleClick}>Focus the input</button>
    </div>
  );
};

export default Form;
