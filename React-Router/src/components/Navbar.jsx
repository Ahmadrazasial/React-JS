import React from 'react'
import { NavLink } from 'react-router'
import '../Nav.css';

const Navbar = () => {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <NavLink to="/"
              className={({ isActive }) => {
               return isActive ? 'active' : '';
               
              }}
              end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/login">
              Login
            </NavLink>
            
          </li>
          <li><NavLink to="/users/1">Cards</NavLink></li>
          <li><NavLink to="/quiz-end"> Quiz Page</NavLink></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
