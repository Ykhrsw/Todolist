import React from 'react'

const CompleteBtn = () => {
  return (
    <div>
      <input
        type="text"
        placeholder="ここからタスクを追加"/>
      <button>タスクを完了</button>
    </div>
  )
}


function TodoComp() {
  return <CompleteBtn />
}

export default TodoComp