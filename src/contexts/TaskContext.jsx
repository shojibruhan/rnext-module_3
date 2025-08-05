import { createContext, useContext, useReducer } from "react";
import taskReducer from "../components/reducers/taskReducer";
import { initialTasks } from "../data/tasks";

export const TasksContext = createContext(null);
export const TasksDispatchContext = createContext(null);

export default function TaskContextProvider({ children }) {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  return (
    <TasksContext.Provider value={tasks}>
      <TasksDispatchContext.Provider value={dispatch}>
        {children}
      </TasksDispatchContext.Provider>
    </TasksContext.Provider>
  );
}

// export default TaskContextProvider;
export function useTasks() {
  return useContext(TasksContext);
}
export function useTasksDispatch() {
  return useContext(TasksDispatchContext);
}
