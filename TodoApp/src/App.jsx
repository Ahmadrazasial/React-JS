import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { TiEdit } from "react-icons/ti";
import { AiFillDelete } from "react-icons/ai";


function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showCompleted, setShowCompleted] = useState(false)

  const saveToLs = (todos) => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  useEffect(() => {
    const ts = localStorage.getItem("todos");
    console.log(ts);
    setTodos(ts ? JSON.parse(ts) : []);
  }, [])

  const handleChange = (e) => {
    setTodo(e.target.value)

  }
  const handleAdd = (e) => {
    e.preventDefault();
    setTodos([...todos, { id: uuidv4(), todo, isCompelted: false }]);
    setTodo("");
    saveToLs([...todos, { id: uuidv4(), todo, isCompelted: false }]);

  }

  const handleEdit = (e, id) => {

    todos.map(item => {
      if (item.id === id) {
        setTodo(item.todo);

      }
    })
    setTodos(todos.filter(item => item.id !== id));
    saveToLs(todos.filter(item => item.id !== id));
  }
  const handleDelete = (e, id) => {
    console.log(id);
    const newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos);
    saveToLs(newTodos);
  }
  const handleCheck = (e, id) => {
    // const id = e.target.id;
    // console.log(id);
    // const index = todos.findIndex(item => item.id === id);
    // todos[index].isCompeleted = !todos[index].isCompeleted;
    // console.log(todos[index].isCompeleted);
    // setTodos([...todos]);
    todos.map(item => {
      if (item.id === id) {
        item.isCompeleted = !item.isCompeleted;
      }
    })
    setTodos([...todos]);
    saveToLs([...todos]);
  }


  return (
    <>
    <Navbar />
      <div className="container w-[100%] mx-auto">
        <div className="bg-violet-100 md:3/4 lg:w-3/5   mx-auto px-3 py-2 md:px-5 md:py-3 ">
          <div className="addTodo w-full flex flex-col items-center">
            <h2 className='text-lg font-bold my-2'>Add Todo</h2>
            <form onSubmit={handleAdd} className='flex items-center w-full gap-2'>
              <input onChange={handleChange} value={todo} type="text" className='bg-white w-full py-1 md:py-2  px-2 text-violet-800 focus:border-violet-800 focus:outline-none ' />
              <button type='submit' disabled={todo.length < 3} className='bg-violet-800 disabled:bg-violet-600 hover:bg-violet-900  text-white font-bold px-3 py-1 md:px-10 md:py-2 rounded-sm cursor-pointer '>Save</button>
            </form>
          </div>

          <div className="todos my-5 w-full">
            <input type="checkbox" id="completed" checked={showCompleted} onChange={() => setShowCompleted(!showCompleted)} />
            <label htmlFor="completed" className='mx-2'>
              Show Completed
            </label>
            <hr className='w-[90%] mx-auto my-2 '/>
            <h2 className='h2'>Your Todos</h2>
            {todos.length === 0 ? <div className='my-1'>No Todos to display</div> : null}
            {todos.map(item => {
              return (showCompleted || !item.isCompeleted) && <div key={item.id} className="todo flex justify-between w-full my-2">
                <div className="flex gap-5">
                  <input type="checkbox" checked={item.isCompeleted} onChange={(e) => handleCheck(e, item.id)} id={item.id} />
                  <div className={`text ${item.isCompeleted ? 'line-through' : ''}`}>{item.todo}</div>
                </div>
                <div className="buttons flex h-full">
                  <button onClick={(e) => handleEdit(e, item.id)} className="edit bg-violet-800 hover:bg-violet-900 text-md text-white mx-3 px-3 py-1 rounded-sm cursor-pointer "><TiEdit />
                  </button>
                  <button onClick={(e) => handleDelete(e, item.id)} className="delete bg-violet-800 hover:bg-violet-900 text-md text-white mx-3 px-3 py-1 rounded-sm cursor-pointer "><AiFillDelete />
                  </button>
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
