
import { Outlet ,createBrowserRouter,RouterProvider } from 'react-router'
import Navbar from './components/Navbar'
import './App.css'
import Home from './Home'
import Login from './components/Login'
import About from './components/About'

// let router = createBrowserRouter([
//   {
//       path:"/",
//       element: <><Navbar /><Home /></>
//   },
//     {
//       path: "/login",
//       element: <><Navbar /><Login /></>
//     },{
//       path: "/about",
//       element: <><Navbar /> <About /></>
//     }  
// ]);
function App() {


  return (
    <>
    <Navbar />
     
    <main>
      <Outlet/>
    </main>
    {/* <RouterProvider router={router} /> */}
    </>
  )
}

export default App
