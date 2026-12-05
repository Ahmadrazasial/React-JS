import { useState } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';



function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const handleChange = (e) => {
    setTodo(e.target.value)
    console.log(todo)

  }
  const handleAdd = (e) => {
    e.preventDefault();
    setTodos([...todos, { id: uuidv4(), todo, isComplted: false }]);
    setTodo("");
    console.log(todos)

  }

  const handleEdit = (e) => {
    const id = e.target.parentElement.parentElement.firstChild.firstChild.id;
    todos.map(item => {
      if (item.id === id) {
        setTodo(item.todo);
        setTodos([...todos,{ id: item.id, todo: item.todo, isCompleted: false}])
    }})

  }
  const handleDelete = (e) => {
    const id = e.target.parentElement.parentElement.firstChild.firstChild.id;
    console.log(id);
    const newTodos = todos.filter(item => {
      return item.id !== id});
    setTodos(newTodos);
  }
  const handleCheck = (e) => {
    const id = e.target.id;
    // console.log(id);
    // const index = todos.findIndex(item => item.id === id);
    // todos[index].isCompleted = !todos[index].isCompleted;
    // console.log(todos[index].isCompleted);
    // setTodos([...todos]);
    todos.map(item => {
      if (item.id === id) {
        item.isCompleted = !item.isCompleted;
      }
    })
    setTodos([...todos]);
  }

  return (
    <>
      <div className="container">
        <Navbar />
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
            {todos.length === 0 ? <div className=' my-1'>No Todos to display</div> : null}
            {todos.map(item => {
              return <div key={item.id} className="todo flex justify-between w-[40%] my-2">
                <div className="flex gap-5">
                  <input type="checkbox" onChange={handleCheck} id={item.id} />
                <div className={`text ${item.isCompleted ? 'line-through' : ''}`}>{item.todo}</div>
                </div>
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
