import React, { useState } from "react";
import ChatRoom from "./components/ChatRoom";

const App = () => {
  const [show, setShow] = useState(true);
  return (
    <>
      {show && <ChatRoom />}
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
    </>
  );
};

export default App;
