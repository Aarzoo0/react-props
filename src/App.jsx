import React from 'react'
import Section1 from './components/section1/Section1'


export default function App() {
  const users=[
    {
      img:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
      intro:"",
      tag: 'Satisfied'
    },
    {
      img:"https://plus.unsplash.com/premium_photo-1675713554219-222b21eb19f3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=388",
      intro:"",
      tag: 'Satisfied'
    },
     {
      img:"https://images.unsplash.com/photo-1624797432677-6f803a98acb3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=386",
      intro:"",
      tag: 'Underbanked'
    },
    {
      img:"https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"",
      tag: 'Underserved'
    },
   
    {
      img:"https://images.unsplash.com/photo-1718209881007-c0ecdfc00f9d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJ1c2luZXNzJTIwbWFufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      intro:"",
      tag: 'Underbanked'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
      
    </div>
  )
}
