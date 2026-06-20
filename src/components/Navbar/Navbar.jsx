import React, { useContext } from 'react'
import { LuCakeSlice } from "react-icons/lu";
import { RiShoppingBasketLine } from "react-icons/ri";
import './Navbar.css'
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/ContextProvider';

export const Navbar = () => {
    const{cart}= useContext(CartContext)
  return (
    
    
    <div className='flex justify-between p-8 shadow-2xs'>
        <div className='flex items-center gap-x-1.5'>
            <LuCakeSlice className='text-[#EC3B7B]' size={25}/>
            <p className='text-[#EC3B7B] text-2xl font-semibold'>Sweet Delights</p>
        </div>
        <ul className='flex items-center gap-7 text-[8A6F6B] font-medium text-xl'>
            <li><Link to='/'> Home</Link></li>
            <li><Link to='/cakes'> Cakes</Link></li>
            <li><Link to='/pastries'> Pastries</Link></li>
            <li><Link to='/about'>About</Link></li>

        </ul>
        <div className='flex items-center gap-4.5'>
            <Link to='/loginsignup'><button className='login_button'>Login</button></Link>
            <Link to='/cart'><RiShoppingBasketLine size={35}/></Link>
          
            <div className='nav-cart-count'>{ cart.length}</div>
              <p>ADD CART</p>
        </div>
    </div>
  )
}
