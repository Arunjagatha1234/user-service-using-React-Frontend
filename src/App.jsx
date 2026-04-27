import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import HomePage from './pages/HomePage'
import { Link, Routes, Route } from 'react-router-dom'
import CreateUser from './pages/CreateUser'
import UsersPage from './pages/UsersPage'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav>
        <Link to="/home" >Home</Link> | {" "}
        <Link to="/users">Users</Link> | {" "}
        <Link to="/create">Create User</Link>
      </nav>

      <Routes>
        <Route path="/home" element ={<HomePage/>}/>
        <Route path = "/users" element ={<UsersPage/>}/>
        <Route path = "/create" element = {<CreateUser/>}/>
      </Routes>
    </>
  )
}

export default App
