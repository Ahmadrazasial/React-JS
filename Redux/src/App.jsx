
import Navbar from './component/Navbar'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from './redux/counter/counter';

function App() {
  const count = useSelector((state) => state.counter.value);
  const disPatch = useDispatch()

  return (
    <>
      <Navbar count={count} />
      <div>
        <button onClick={() => disPatch(decrement())}>Decrement</button>
        {count}
        <button onClick={() => disPatch(increment())}>Increment</button>
      </div>

    </>
  )
}

export default App
