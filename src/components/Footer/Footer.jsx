import React from 'react'
import { LuCakeSlice } from "react-icons/lu";

export const Footer = () => {
  return (
    <div className='bg-[#FFF7F5]'>
        <div className='text-center'>
            
        <LuCakeSlice size={30} className='text-[#EC3B7B] text-center'/>
        <p className='text-center text-xl font-semibold my-7'>Sweet Delights </p>
        </div>
        <p className='text-center text-gray-600 my-7'>Freshly baked happiness delivered to your door.</p>
        <p className='text-center text-gray-600 my-7'>&copy;2025 Sweet Delights Bakery. All rights reserved.</p>
    
    </div>
  )
}
