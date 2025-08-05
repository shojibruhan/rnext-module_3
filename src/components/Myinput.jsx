import React, { forwardRef } from "react";

const Myinput = function (props, ref) {
  return <input {...props} ref={ref} />;
};

const ForwardMyInput = forwardRef(Myinput);

export default ForwardMyInput;
