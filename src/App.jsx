import React, { useState } from "react";
import Counter from "./components/Counter";
import "./style.css";

const App = () => {
  const [isPlayerA, setIsPlayerA] = useState(true);
  return (
    <div>
      {isPlayerA ? (
        <Counter key={"taylor"} person="Taylor" />
      ) : (
        <Counter key={"sarah"} person="Sarah" />
      )}
      {/* {isPlayerA && <Counter person={"Taylor"} />}
      {!isPlayerA && <Counter person={"Sarah"} />} */}
      <button
        onClick={() => {
          setIsPlayerA(!isPlayerA);
        }}
      >
        Next player!
      </button>
    </div>
  );
};

export default App;
