import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import { useEffect } from 'react'

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState(()=>{
    let stored = localStorage.getItem("todos")
    return stored ? JSON.parse(stored) : []
  })
  const [editId, setEditId] = useState(null)
  const [showFinished, setshowFinished] = useState(false)

  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])
  
  const handleEdit=(id)=>{
    let t = todos.find(item=>item.id === id)
    if(!t) return

    setTodo(t.todo)
    setEditId(id)
  }

  const handleDelete=(id)=>{
    let newTodos = todos.filter(item=>{
      return item.id!==id;
    })
    setTodos(newTodos)

    
  }

  const handleAdd=()=>{
  if(todo.trim() === "") return

  if(editId !== null){
    let newTodos = todos.map(item=>
      item.id === editId ? {...item, todo} : item
    )
    setTodos(newTodos)
    setEditId(null)
  }
  else{
    setTodos([...todos, {id: Date.now(), todo, isCompleted: false}])
  }

  setTodo("")
  }

   const handleChange=(e)=>{
    setTodo(e.target.value)
  }

  const handleCheckbox=(e) => {
    let id = Number(e.target.name)

    let newTodos = todos.map(item=>
      item.id === id ? {...item, isCompleted: !item.isCompleted}:item
    )
    
    setTodos(newTodos)
  }

  const toggleFinished =()=>{
    setshowFinished(prev => !prev)
  }
  

  return (
    <>
    <Navbar/>
      <div className="container mx-auto my-5 rounded-xl bg-violet-100 p-5 min-h-[80vh] md:w-1/2">
        <div className="addTodo my-7">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <input onChange={handleChange} value={todo} className='bg-white w-1/2' type="text"/>
          <button onClick={handleAdd} className='bg-violet-700 hover:bg-violet-900 p-3 py-1 rounded-md mx-6 text-sm text-white font-bold'>{editId !== null ? "Update" : "Add"}</button>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> Finished tasks
          <h2 className='text-xl font-bold'>Your Tudos</h2>
          <div className="todos">
            {todos.length === 0 && <div className='m-5'>No Todos to Display.</div>}
            {todos.map(item=>(
              
              (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex w-1/2 justify-between my-2">
              <div className='flex gap-5'>
              <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted}/>
              <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
              </div>
              <div className="buttons">
              <button onClick={(e)=>{handleEdit(item.id)}} className='bg-violet-700 hover:bg-violet-900 p-3 py-1 rounded-md mx-1 text-sm text-white font-bold'>Edit</button>
              <button onClick={(e)=>{handleDelete(item.id)}} className='bg-violet-700 hover:bg-violet-900 p-3 py-1 rounded-md mx-1 text-sm text-white font-bold'>Delete</button>
              </div>
              </div>
          ))}
          </div>
      </div>
    </>
  )
}

export default App
