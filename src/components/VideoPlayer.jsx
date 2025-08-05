import { useEffect, useRef } from "react";

export default function VideoPlayer({ src, isPlaying }) {
  const ref = useRef(null);
  let testRef = useRef(0);

  useEffect(() => {
    testRef.current = testRef.current + 1;
    console.log(testRef.current);
    console.log("object");
    if (isPlaying) {
      ref.current.play();
    } else {
      ref.current.pause();
    }
  }, [isPlaying]);

  return <video src={src} ref={ref}></video>;
}
