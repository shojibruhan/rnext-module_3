import React, { useState } from "react";
import CatFriends from "./components/CatFriends";

const App = () => {
  const [show, setShow] = useState(true);
  return (
    <>
      {show && <CatFriends />}
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
    </>
  );
};

export default App;
