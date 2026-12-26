import React from 'react'
import { useSelector,useDispatch } from 'react-redux'

const Navbar = () => {
    const count = useSelector((state) => state.counter.value);

    return (
    <div>
      Hey I am a Navbar counter {count}
    </div>
  )
}

export default Navbar
