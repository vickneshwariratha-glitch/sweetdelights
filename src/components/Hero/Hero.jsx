import React from 'react'
import './Hero.css'
import Heroimg from '../../assets/hero_image.jpg'



export const Hero = () => {
  return (
    <div className='hero container mx-auto flex my-20 bg-[#FFF7F5]'>
        <div className='hero-left w-1/2'>
            <h2 className='text-5xl leading-13 font-medium my-5 w-2/3'>Freshly Baked Happiness Delivered to Your Door</h2>
            <p className='text-xl w-2/3'>Experience the finest cakes and pastries crafted with love, premium ingredients, and a touch of magic. Perfect for every Celebration.</p>
            <button className='order-button'>Order Now</button>
        </div>

        <div className='hero-right w-1/2 ml-4'>
         <img src={Heroimg}/>
            
        </div>
    </div>
  )
}
