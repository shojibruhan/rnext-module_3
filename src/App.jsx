import React from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import TaskContextProvider from "./contexts/TaskContext";
import "./style.css";

const App = () => {
  return (
    <TaskContextProvider>
      <h1>Prague itinerary</h1>

      <AddTask />

      <TaskList />
    </TaskContextProvider>
  );
};

export default App;
