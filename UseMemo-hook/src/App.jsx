import { useState, useMemo,useRef } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { createTodos } from './components/utils.js'
import Todolist from './components/Todolist.jsx'

//  function isMagical(n) {
//   return (n + 1) % 1_000_000 === 0;

//   // return result;
// }
// // const ref = useRef(30_000_000)
// const nums =(length) => new Array(length).fill(0).map((_, i) => {
//   return {
//     index: i,
//     isMagical: isMagical(i)
//   }
// })

const todos = createTodos();

function App() {
//  const ref = useRef(30_000_000)
  const [count, setCount] = useState(0)
  const [tab, setTab] = useState('all')

  // const [numbers, setNumbers] = useState(()=> nums(ref.current))

  // const magicalNumbers = useMemo(() =>
  //   numbers.filter(num => num.isMagical === true)
  //   , [numbers])
  // console.log('Magical number:', magicalNumbers);

  return (
    <>
      {/* <ul>
        {magicalNumbers && magicalNumbers.map((num) => {
          return <li key={num.index}>{num.index}</li>
        })}
      </ul> */}
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => {
          
           const nextCount = count + 1;
            setCount(nextCount);
            nextCount % 10 === 0 && setNumbers(nums(ref.current -= 5_000_000));
            
           } }
        >
          Count is {count}

        </button>
        //skipping rendering of Todolist component when count is changed by using useMemo hook in Todolist component
        <button onClick={() => setTab('all')}>All</button>
        <button onClick={() => setTab('active')}>Active</button>
        <button onClick={() => setTab('completed')}>Completed</button>
        <hr/>
        <Todolist todos={todos} tab={tab}/>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
