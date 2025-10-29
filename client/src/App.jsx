import { useState } from 'react'
import * as userService from "./services/user.Services"
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Dashboard from './pages/Dashboard/dashboard'
import Home from './pages/Home/home'


import './index.css'
function App() {
  return(

    <>
          <BrowserRouter>
            <Routes>
                <Route path="/"  element={<Home/>}/>
                <Route path="dashboard"  element={<Dashboard/>}/>
            </Routes>
          </BrowserRouter>

    </>
  )
  
}

export default App
