import React from 'react'
import Navbar from '../section1/Navbar'
import Page1Content from './Page1Content'

export default function Section1( props) {
   

  return (
    <div className='h-screen w-full bg-white'>
      <Navbar/>
      <Page1Content users={props.users} />
    </div>
  )
}
