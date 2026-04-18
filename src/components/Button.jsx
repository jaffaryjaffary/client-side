import React from 'react'
import { FaPlus } from "react-icons/fa";

export const Button = ({setOpenModal}) => {
  return (
    <div className='flex items-center justify-center mt-10'>
     <button onClick={()=> setOpenModal(true)}
     className='bg-blue-300 p-2 rounded-full cursor-pointer'><FaPlus  size={50} color='white' /></button>
    </div>
  )
}
