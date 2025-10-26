import React from 'react'
import { MoveRight } from 'lucide-react';


export default function RightCard(props) {
  return (
    <div className='h-full shrink-0 overflow-hidden relative w-80 rounded-3xl'>
      <img className='h-full w-full object-cover' src={props.img} alt="" />

      <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>

        <h2 className='bg-white text-2xl font-semibold rounded-full h-14 w-14 flex justify-center items-center'>
          {props.id + 1}
        </h2>
        <div>
          <p className='text-shadow-2xs text-xl leading-relaxed text-white mb-14'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus ut assumenda ducimus laborum, illo quisquam adipisci. Ab necessitatibus optio corrupti?</p>
          <div className='flex justify-between'>
            
            <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full'>
              {props.tag}
            </button>

            <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full'>  <MoveRight /></button>
          </div>
        </div>


      </div>

    </div>
  )
}
