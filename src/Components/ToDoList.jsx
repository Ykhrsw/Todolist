import React from 'react';
import Todo from './Todo';

const ToDoList = ({ tasks, handleCompleteTask }) => {
  return (
    <div>
      {tasks.map((task) => (
        <Todo task={task} key={task.id} handleCompleteTask={handleCompleteTask} />
      ))}
    </div>
  );
};

export default ToDoList;