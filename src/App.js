import ToDoList from "./Components/ToDoList";
import { useState, useRef } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const taskNameRef = useRef();

  const handleAddTask = () => {
    const name = inputValue;
    if (!name) return;
    setTasks((prevTasks) => [
      ...prevTasks,
      { id: Date.now(), name, completed: false },
    ]);
    setInputValue("");
    taskNameRef.current.value = "";
  };

  const handleCompleteTask = (id) => {
    const newTasks = [...tasks];
    const task = newTasks.find((task) => task.id === id);
    if (task) {
      task.completed = !task.completed;
      setTasks(newTasks);
    }
  };

  return (
    <div>
      <div className="taskCount">
        残りのタスク：{tasks.filter((task) => !task.completed).length}
      </div>
      <input
        className="taskInput"
        type="text"
        ref={taskNameRef}
        placeholder="ここから追加してください"
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}/><br/>
      <button className="taskBtn" onClick={handleAddTask}>タスクを追加</button>
      <button className="clearBtn" onClick={() => setTasks([])}>タスクをクリア</button>
      {/* 画面最下部にチェックボックス付きのタスクリストを表示 */}
      <div className="todoList" style={{ marginTop: "40px" }}>
        <ToDoList tasks={tasks} handleCompleteTask={handleCompleteTask} />
      </div>
    </div>
  );
}

export default App;

