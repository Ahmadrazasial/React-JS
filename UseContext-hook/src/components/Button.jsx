import React ,{useContext} from 'react'
import Component1 from './Component1'
import { counterContext } from '../context/CounterContext'


const Button = () => {
    const {count,setCount} = useContext(counterContext)
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        <span><Component1 />
        </span>Click me</button>
    </div>
  )
}

export default Button
