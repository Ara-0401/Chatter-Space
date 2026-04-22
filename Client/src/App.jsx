import React from 'react'
import {Routes,Route} from "react-router-dom"
import Login from './pages/Login'
import Register from './pages/Register'
import Container from './components/Layout/Container'
import RoomPanel from './components/RoomPanel'
const App = () => {

  return (
  <Routes>
    <Route path='/' element={<Login/>}/>
    <Route  path='/register' element={<Register/>}/>
    <Route path='/container' element={<Container/>}>
      <Route  path='container/chat' element={<RoomPanel/>}/>
    </Route>
  </Routes>
  )
}

export default App