import { useState } from 'react'
import Navbar from './components/Navbar'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
const handleChange = (e)=>{
    setTodo(e.target.value)
    console.log(todo)
    
  }
  const handleAdd = (e) =>{
    e.preventDefault();
    setTodos([...todos,{todo,isComplted:false}])
    console.log(todos)

  }
  
  const handleEdit = ()=>{
    
  }
  const handleDelete = ()=>{
    
  }

  return (
    <>
     <div className="container">
      <Navbar/>
      <div className="bg-violet-100 w-[90%] mx-auto my-5 px-5 py-3">
        <div className="addTodo">
          <h2 className='text-lg font-bold my-2'>Add Todo</h2>
          <form onSubmit={handleAdd}> 
            <input onChange={handleChange} value={todo} type="text" className='bg-white w-1/3 py-1 px-2 text-violet-800 focus:border-violet-800 focus:outline-none ' />
            <button type='submit' className='bg-violet-800 hover:bg-violet-900  text-white mx-3 px-3 py-1 rounded-sm cursor-pointer '>Add </button>
          </form>
        </div>
        <div className="todos my-5 w-full">
          <h2 className='h2'>Your Todos</h2>
            {todos.map(item =>{

           return <div key={item.todo} className="todo flex justify-between w-[40%] my-2">
            <div className="text">{item.todo}</div>
            <div className="buttons">
              <button onClick={handleEdit} className="edit bg-violet-800 hover:bg-violet-900 text-sm text-white mx-3 px-3 py-1 rounded-sm cursor-pointer ">Edit</button>
            <button onClick={handleDelete} className="delete bg-violet-800 hover:bg-violet-900 text-sm text-white mx-3 px-3 py-1 rounded-sm cursor-pointer ">Delete</button>
            </div>
            
          </div>
          })}
        </div>
      </div>
     </div>
    </>
  )
}

export default App
