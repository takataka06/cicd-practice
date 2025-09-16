import { useState, type FormEvent } from 'react'
import './App.css'

function App() {
  const [todos,setTodos] =useState([
    { id: 1, title: '買い物', completed: false },
    { id: 2, title: '散歩', completed: true },
    { id: 3, title: '読書', completed: false },
  ])
  const [title,setTitle] = useState('')

  const handlesubmit = (e: FormEvent) => {
    e.preventDefault()
    setTodos([...todos, {id:todos.length +1,title,  completed:false}])
    setTitle('')
  }
  return ( 
    <>
      <div>
        {todos.map((todo) => (
          <div key={todo.id}>{todo.title}</div>
        ))}
      </div>
      <form onSubmit={handlesubmit}>
        <input type="text" placeholder='todo入力' name='title' value={title} onChange={(e) => setTitle(e.target.value)}/>
        <button type='submit'>追加</button>
      </form>

    </>
  )
}

export default App
