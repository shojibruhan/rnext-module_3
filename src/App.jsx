import React, { useState } from "react";
import PlayGround from "./components/PlayGround";

const App = () => {
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Unmount" : "Mount"} the component
      </button>
      {show && <hr />}
      {show && <PlayGround />}
    </div>
  );
};

export default App;
