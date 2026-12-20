import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='flex justify-between px-5 py-2 md:px-10 md:py-3 bg-slate-600  w-full text-white'>
        <div className='logo'><span className='font-bold md:text-xl cursor-pointer'>My Task</span></div>
        <ul className='flex gap-5'>
            <li className='cursor-pointer text-sm md:text-md hover:scale-110 transition-all duration-200'>Home</li>
            <li className='cursor-pointer text-sm md:text-md hover:scale-110 transition-all duration-200'>Your Tasks</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
