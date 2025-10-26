import React from 'react'
import { ArrowUpRight } from 'lucide-react';


export default function LeftContent() {
  return (
    <div className='h-full flex flex-col justify-between w-1/3 '>
            <div className='p-6'>
                <h3 className='mb-7 text-5xl font-bold'>
                 Prospective <br/>
                 <span className='text-gray-600'>Customer</span>
                 <br/>
                 segmentation
                </h3>
                <p className='text-md'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo ipsum eligendi hic nisi officia. Harum nostrum explicabo eaque perferendis officiis.
                </p>
            </div>
            <div className='text-8xl'>
                <ArrowUpRight size={60}/>
            </div>
          
        </div>
  )
}
