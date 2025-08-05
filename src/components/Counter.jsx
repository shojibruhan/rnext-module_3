// import React, { useRef } from "react";

// const Counter = () => {
//   console.log("Rendering. . .");

//   let ref = useRef(0);

//   const handleClick = () => {
//     console.log((ref.current = ref.current + 1));
//   };
//   return (
//     <div>
//       <button onClick={handleClick}>Click Me </button>
//     </div>
//   );
// };

// export default Counter;
import { useRef } from "react";

export default function Counter() {
  let countRef = useRef(0);

  function handleClick() {
    // This doesn't re-render the component!
    countRef.current = countRef.current + 1;
    console.log(countRef.current);
  }

  return (
    <button onClick={handleClick}>You clicked {countRef.current} times</button>
  );
}
