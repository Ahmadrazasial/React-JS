import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='flex justify-between px-10 py-3 bg-slate-600 mx-auto w-[100%] text-white'>
        <div className='logo'><span className='font-bold text-xl cursor-pointer'>My Task</span></div>
        <ul className='flex gap-5'>
            <li className='cursor-pointer text-md hover:scale-110 transition-all duration-200'>Home</li>
            <li className='cursor-pointer text-md hover:scale-110 transition-all duration-200'>Your Tasks</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
