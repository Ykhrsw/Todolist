import React from 'react';

const Todo = ({ task, handleCompleteTask }) => {
  const handleTaskClick = () => {
    handleCompleteTask(task.id);
  };

  return (
    <label>
      <input type="checkbox" checked={task.completed} onChange={handleTaskClick} />
      {task.name}
    </label>
  );
};

export default Todo;