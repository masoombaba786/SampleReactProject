import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div><h1>Welcome to react projects App</h1>
    <App1></App1>
    </div>
  )
}

function App1() {

  return (
    <div><h1>Welcome to react projects App1</h1>
    <h2>Thanks for pusing the code to Github</h2>
      <h3>These changes from Main</h3>
      <h4>First Branch changes</h4>
    </div>
  )
}



export default App
