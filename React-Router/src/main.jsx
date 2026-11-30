import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router';
import About from './components/About';
import Login from './components/Login';
import Home from './Home.jsx'
import User from './components/User.jsx';
import Cards ,{ userLoader }  from './components/Cards.jsx';
import QuizTimeout, { quizAction } from './components/Timesout.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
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
      },
      {
        path: "/profile/:userName",
        element: <User />
      }
      ,{
        path: "/users/:userid",
        element: <Cards />,
        loader: userLoader
      },
      {
        path: "/quiz-end",
        element: <QuizTimeout />,
        action: quizAction
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App/> */}
    <RouterProvider router={router} />
  </StrictMode>
)
