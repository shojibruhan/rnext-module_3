import { useState } from "react";

export default function useFormInput() {
  const [value, setValue] = useState("");

  function handleChange(e) {
    setValue(e.target.value);
  }
}
