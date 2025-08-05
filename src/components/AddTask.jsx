import React, { useState } from "react";
import { useTasks, useTasksDispatch } from "../contexts/TaskContext";
import { getNextId } from "../utils/getNextId";

const AddTask = () => {
  const [text, setText] = useState("");
  const tasks = useTasks();
  const dispatch = useTasksDispatch();

  const handleChangeText = (e) => {
    setText(e.target.value);
  };

  return (
    <>
      <input
        value={text}
        placeholder="Add Task"
        onChange={handleChangeText}
        // onChange={(e) => handleChangeText(e)}
      />
      <button
        onClick={() => {
          setText("");
          dispatch({
            type: "added",
            id: getNextId(tasks),
            text,
          }); // added
        }}
      >
        Add
      </button>
    </>
  );
};

export default AddTask;
