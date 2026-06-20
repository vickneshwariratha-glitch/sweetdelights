import React from 'react'
import BigCake1 from '../assets/bigcakeimg.jpg'

import BigCake2 from '../assets/bigcake2img.jpg'
import Row1cake1 from '../assets/cakerow1.jpg'
import Row1cake2 from '../assets/cake2row1.jpg'
import Row1cake3 from '../assets/cake3row1.jpg'
import Row1cake4 from '../assets/cake4row1.jpg'


import Row2cake1 from '../assets/row2cake1.jpg'
import Row2cake2 from '../assets/row2cake2.jpg'
import Row2cake3 from '../assets/row2cake3.jpg'
import Row2cake4 from '../assets/row2cake4.jpg'
import { Card } from '../components/Card/Card'
import { Behind_scenes } from '../components/Behind_Scenes/behind_scenes'
export const Cakes = () => {
  return (
    <div className='bg-[#FFF7F5] container mx-auto'>
<div className='flex mx-10 gap-5'>
  <img src={BigCake1} className='w-150 h-120'/>
  <img src={BigCake2} className='w-150 h-120'/>

</div>
<div className='my-10'>
  <h1 className='text-4xl text-[#EC3B7B] my-5 P-5'>The Cake Flavours</h1>
  <p>Explore our curated selection of hand-rolled pastries, bakes daily using <br/>traditional French methods and premium stone-ground flour.</p>
  <div className='flex gap-7 m-10'>
             <Card imgSrc={Row1cake1}
            imgAlt="choco truffle image" title="Chocolate Truffle" description="Rich, dense choclate layers coated in a smooth ganache." price="850"
            buttonText="Order Now"/>
  
             <Card imgSrc={Row1cake2}
            imgAlt="choco truffle image" title="Red Velvet" description="Rich, red velvet flavor coated in a smooth ganache." price="970"
            buttonText="Order Now"/>
  
            <Card imgSrc={Row1cake3}
            imgAlt="choco truffle image" title="Black Forest" description="Rich, creamy black forest ganache." price="650"
            buttonText="Order Now"/>
  
            <Card imgSrc={Row1cake4}
            imgAlt="choco truffle image" title="Pineapple" description="Rich, red velvet flavor coated in a smooth ganache." price="450"
            buttonText="Order Now"/>
            
            </div>

            <div className='flex gap-7 m-10'>
             <Card imgSrc={Row2cake1}
            imgAlt="choco truffle image" title="Chocolate Truffle" description="Rich, dense choclate layers coated in a smooth ganache." price="850"
            buttonText="Order Now"/>
  
             <Card imgSrc={Row2cake2}
            imgAlt="choco truffle image" title="Red Velvet" description="Rich, red velvet flavor coated in a smooth ganache." price="970"
            buttonText="Order Now"/>
  
            <Card imgSrc={Row2cake3}
            imgAlt="choco truffle image" title="Black Forest" description="Rich, creamy black forest ganache." price="650"
            buttonText="Order Now"/>
  
            <Card imgSrc={Row2cake4}
            imgAlt="choco truffle image" title="Pineapple" description="Rich, red velvet flavor coated in a smooth ganache." price="450"
            buttonText="Order Now"/>
            
            </div>

</div>
<Behind_scenes/>


    </div>
  )
}
