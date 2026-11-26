import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router';
import About from './components/About';
import Login from './components/Login';
import Home from './Home.jsx'
let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [{
      index: true,
      element: <Home />
    },
    {
      path: "/about",
      element: <About />
    },
    {
      path: "/login",
      element: <Login />
    }]
  }
]);
createRoot(document.getElementById('root')).render(
  // <StrictMode>


  <RouterProvider router={router} />
  // </StrictMode>,
)
