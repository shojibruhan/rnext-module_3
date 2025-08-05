import React, { forwardRef, useImperativeHandle, useRef } from "react";

const Myinput = function (props, ref) {
  const realInputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus() {
      realInputRef.current.focus();
    },
  }));
  return <input {...props} ref={realInputRef} />;
};

const ForwardMyInput = forwardRef(Myinput);

export default ForwardMyInput;
