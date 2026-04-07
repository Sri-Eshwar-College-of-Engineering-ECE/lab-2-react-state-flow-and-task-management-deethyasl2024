import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTask, deleteTask } from "../redux/taskSlice";

function TaskList() {
  const tasks = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  return (
    <div>
      {tasks.map(task => (
        <div key={task.id}>
          <span
            onClick={() => dispatch(toggleTask(task.id))}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              cursor: "pointer"
            }}
          >
            {task.text}
          </span>
          <button onClick={() => dispatch(deleteTask(task.id))}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;