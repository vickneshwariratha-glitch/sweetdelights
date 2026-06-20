import { useState } from 'react'


import './App.css'
import { Navbar } from './components/Navbar/Navbar'
import { Home } from './pages/Home'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import { Cakes } from './pages/Cakes'
import { Pastries } from './pages/Pastries'
import { About } from './pages/About'
import { Cart } from './pages/Cart'
import { LoginSignup } from './pages/LoginSignup'
import { Footer } from './components/Footer/Footer'

function App() {
 
return (
    <div>
    <BrowserRouter>
    <Navbar/>
    <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/cakes' element={<Cakes/>}></Route>
        <Route path='/pastries' element={<Pastries/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/loginsignup' element={<LoginSignup/>}></Route>

    </Routes>
    <Footer/>
    </BrowserRouter>
        </div>
    
)
 
}

export default App
