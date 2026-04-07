import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskSlice";

function TaskInput() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  return (
    <div>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={() => {
        dispatch(addTask(task));
        setTask("");
      }}>
        Add
      </button>
    </div>
  );
}

export default TaskInput;