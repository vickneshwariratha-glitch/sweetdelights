import React from 'react'
import BehindImg1 from '../../assets/behind1.jpg'
import BehindImg2 from '../../assets/behind2.jpg'
import BehindImg3 from '../../assets/behind3.jpg'


export const Behind_scenes = () => {
  return (
    <div className='bg-[#FFF7F5]'>
    <div className='bg-[#FFF3E6] p-5 container mx-auto'>
       <h1 className='text-4xl text-center font-semibold my-5'>Behind the Scenes</h1>
       <p className='text-center text-xl mb-10'>Made in a clean and hygienic kitchen with premium ingredients. Our beakers pour their passion into every single creation.</p>
       <div className='p-10 flex flex-wrap gap-10'>
        <div className='p-5'>
            <img src={BehindImg1} className='rounded-full w-70 h-70'/>
            <p className='text-xl my-5'>Baking with Care</p>

        </div>
         <div className='p-5'>
            <img src={BehindImg2} className='rounded-full w-70 h-70'/>
            <p className='text-xl my-5'>Artistic Decoration</p>

        </div>
         <div className='p-5'>
            <img src={BehindImg3} className='rounded-full w-70 h-70'/>
            <p className='text-xl my-5'>Safe Packaging</p>

        </div>
       </div>
 
    </div>
    </div>
  )
}
