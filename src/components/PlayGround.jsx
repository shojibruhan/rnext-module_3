import React, { useEffect, useState } from "react";

const PlayGround = () => {
  const [text, setText] = useState("a");
  useEffect(() => {
    function onTimeOut() {
      console.log("⏰ " + text);
    }

    console.log('🔵 Schedule " ' + text + ' " log');
    const timeOutId = setTimeout(onTimeOut, 3000);

    //clean up
    return () => {
      console.log('🟡 Cancel " ' + text + ' " log');
      clearTimeout(timeOutId);
    };
  }, [text]);

  return (
    <>
      <label htmlFor="">
        What to Log:{" "}
        <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <h1>{text}</h1>
    </>
  );
};

export default PlayGround;
