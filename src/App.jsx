import React, { useReducer } from "react";
import AddTask from "./components/AddTask";
import taskReducer from "./components/reducers/taskReducer";
import TaskList from "./components/TaskList";
import { initialTasks } from "./data/tasks";
import "./style.css";

const App = () => {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  const getNextId = (data) => {
    const maxId = data.reduce(
      (prev, curr) => (prev && prev.id > curr.id ? prev.id : curr.id),
      0
    );

    console.log(maxId);
    return maxId + 1;
  };
  // handlers
  const handleAddTask = (text) => {
    dispatch({
      type: "added",
      id: getNextId(tasks),
      text,
    }); // added
  };

  const handleChangeTask = (task) => {
    dispatch({
      type: "changed",
      task,
    }); // changed
  };
  const handleDeleteTask = (taskId) => {
    dispatch({
      type: "deleted",
      id: taskId,
    });
  };

  return (
    <>
      <h1>Prague itinerary</h1>

      <AddTask onAdd={handleAddTask} />

      <TaskList
        tasks={tasks}
        onChangeTask={handleChangeTask}
        onDeleteTask={handleDeleteTask}
      />
    </>
  );
};

export default App;
