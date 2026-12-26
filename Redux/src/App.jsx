
import Navbar from './component/Navbar'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from './redux/counter/counter';
import Cart from './component/items';

function App() {
  const count = useSelector((state) => state.counter.value);
  const disPatch = useDispatch()

  return (
    <>
      <Navbar/>
      <div>
        <button onClick={() => disPatch(decrement())}>Decrement</button>
        {count}
        <button onClick={() => disPatch(increment())}>Increment</button>
      </div>
      <Cart/>

    </>
  )
}

export default App
