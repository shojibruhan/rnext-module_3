import React, { useState } from "react";

const AddTask = ({ onAdd }) => {
  const [text, setText] = useState("");

  const handleChangeText = (e) => {
    setText(e.target.value);
  };

  return (
    <>
      <input
        type="text"
        value={text}
        placeholder="Add Task"
        onChange={handleChangeText}
        // onChange={(e) => handleChangeText(e)}
      />
      <button
        onClick={() => {
          setText("");
          onAdd(text);
        }}
      >
        Add
      </button>
    </>
  );
};

export default AddTask;
