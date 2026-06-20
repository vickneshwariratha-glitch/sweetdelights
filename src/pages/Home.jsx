import React from 'react'
import { Hero } from '../components/Hero/Hero'
import { Card } from '../components/Card/Card'
import CakeImg1 from '../assets/cake_categ1.jpg'
import CakeImg2 from '../assets/cake_categ4.jpg'
import CakeImg3 from '../assets/cake_categ3.jpg'
import PastryImg1 from '../assets/pastry_1.jpg'
import PastryImg2 from '../assets/pastry_2.jpg'
import PastryImg3 from '../assets/pastry_3.jpg'
import PastryImg4 from '../assets/pastry_4.jpg'
import { Behind_scenes } from '../components/Behind_Scenes/behind_scenes'
import { Delivery } from '../components/Delivery/Delivery'


export const Home = () => {
  return (
    <div>
       <Hero/>
       <div className='bg-[#F3E9E9]'>
         <h1 className='text-4xl text-center my-4 p-10'>Our Signature Flavours</h1>
         <div className='flex gap-7 m-10'>
           <Card imgSrc={CakeImg1}
          imgAlt="choco truffle image" title="Chocolate Truffle" description="Rich, dense choclate layers coated in a smooth ganache." price="850"
          buttonText="ADD TO CART"/>

           <Card imgSrc={CakeImg2}
          imgAlt="choco truffle image" title="Red Velvet" description="Rich, red velvet flavor coated in a smooth ganache." price="970"
          buttonText="ADD TO CART"/>

          <Card imgSrc={CakeImg3}
          imgAlt="choco truffle image" title="Black Forest" description="Rich, creamy black forest ganache." price="650"
          buttonText="ADD TO CART"/>

          <Card imgSrc={CakeImg2}
          imgAlt="choco truffle image" title="Pineapple" description="Rich, red velvet flavor coated in a smooth ganache." price="450"
          buttonText="ADD TO CART"/>
          
          </div>

          <div>
            <h1 className='text-4xl my-4 text-center'>Delightful Pastries</h1>
            <div className='flex gap-8 flex-wrap m-10'>
              <img src={PastryImg1} className="w-70 h-70" alt="Pastry image1"/>
              <img src={PastryImg2} className="w-70 h-70" alt="Pastry image1"/>
              <img src={PastryImg3} className="w-70 h-70" alt="Pastry image1"/>
              <img src={PastryImg4} className="w-70 h-70" alt="Pastry image1"/>

            </div>

          </div>
           </div>
          <Behind_scenes/>
          <Delivery/>
          
          
      
   
    </div>
  )
}
