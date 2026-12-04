import { useMemo } from 'react';
import { filterTodos } from './utils';


const Todolist = ({todos,tab}) => {
    const visibleTodos = useMemo(() => filterTodos(todos,tab), [todos,tab])
  return (
    <div>
      <ul>
        {visibleTodos && visibleTodos.map((todo)=>{
            return <li key={todo.id}>{todo.completed ? <s>{todo.text}</s> : todo.text}</li>
        })}
      </ul>
    </div>
  )
}

export default Todolist
