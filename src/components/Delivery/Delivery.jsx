import React from 'react'
import { IoMdTime } from "react-icons/io";
import { LuPackageCheck } from "react-icons/lu";
import { GrLocation } from "react-icons/gr";
import { IoMdBicycle } from "react-icons/io";
export const Delivery = () => {
  return (
    <div className='bg-[#F6BCD1] w-225 h-80 container mx-auto'>
        <div className='flex justify-around items-center'>
            <div>
        <h1 className='my-5 p-5 text-3xl font-normal'>Freshness Delivered Quickly</h1>
<div className='flex gap-3 ml-5 mb-5'><IoMdTime size={20}/><p className='text-xl'>Fast Delivery within 60 minutes</p>
</div>
<div className='flex gap-3 ml-5 mb-5'><LuPackageCheck size={20}/><p className='text-xl'>Safe and Secure Packaging</p>
</div>
<div className='flex gap-3 ml-5 mb-5'><GrLocation size={20}/><p className='text-xl'>Live Order Tracking</p>
</div>
</div>
<div>
    <IoMdBicycle size={120}/>
</div>
</div>

    </div>
  )
}
