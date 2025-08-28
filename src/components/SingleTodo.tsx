import React from 'react'
import { Todo } from '../model'
import { AiFillDelete } from "react-icons/ai";
import { MdDone } from "react-icons/md";
import './styles.css'

interface Props {
  todo: Todo
  todos: Todo[]
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}

const SingleTodo: React.FC<Props> = ({todo, todos, setTodos }) => {
  const handleDone = (id: number) => {
    setTodos(todos.map((t) => t.id === id ? {...t, isDone: !t.isDone} : t))
  }

  const handleDelete = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id))
  }

  return (
    <div className='todos__single'>
      {todo.isDone ? (
        <s className="todos__single--text">{todo.todo}</s>
      ) : (
        <span className="todos__single--text">{todo.todo}</span>
      )}
      <div>
        <span className='icon' onClick={() => handleDelete(todo.id)}><AiFillDelete /></span>
        <span className='icon' onClick={() => handleDone(todo.id)}><MdDone /></span>
      </div>
    </div>
  )
}

export default SingleTodo
