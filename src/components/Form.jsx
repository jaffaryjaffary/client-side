import React, {useState } from 'react'
import { IoMdClose } from "react-icons/io";
import { Button } from './Button';
import axios from 'axios';





export const Form = ({openModal, setOpenModal,formData,setFormData,initialValue}) => {
   
    const [error,setError] = useState(false)
    
    


    
    

const HandleSubmit=async(e)=> {

    e.preventDefault()
    if(!formData.title || !formData.description || !formData.status || !formData.priority){

    setError(true)
    }
    
     


    await axios.post('http://localhost:5000/tracker',formData)
    setError(false)
     setOpenModal(false)
    setFormData(initialValue)
    window.location.reload();
    

     
   

   
    
}

  

  
  return (

    <div>

     {openModal &&(

        <div className='absolute top-0 bottom-0 right-0 left-0 flex items-center justify-center h-[1000px] bg-black opacity-85 '>
       
      <div className='flex flex-col bg-white shadow-lg w-90 lg:w-120'>
        <div className='flex items-center justify-between p-4'>
            <h1 className='text-xl font-bold'>Add Feature</h1>
            <IoMdClose  onClick={()=> setOpenModal(false)} className='cursor-pointer'/>
        </div>
        {error &&(

             <div className='p-3'>
            <p className='bg-red-400 p-3'>Please fill all the required fields</p>
        </div>
        )}
       
        <form onSubmit={HandleSubmit}>
            <div className='flex flex-col p-4'>
                <label htmlFor="">Title</label>
                <input type="text" name='title' placeholder='Enter title name' className='bg-gray-300 shadow-lg p-2  outline-0  text-xl '
                value={formData.title}
                onChange={(e)=> setFormData({...formData,title:e.target.value})}
                />
            </div>
            <div className='flex flex-col p-4'>
                <label htmlFor="">Description</label>
                <input type="text" name='description' placeholder='Enter discription' className='bg-gray-300 shadow-lg p-2  outline-0 text-xl'
                 value={formData.description}
                onChange={(e)=> setFormData({...formData,description:e.target.value})}
                />
            </div>
             <div className='flex flex-col p-4'>
                <label htmlFor="">Priority</label>
                <select name="priority" id="" className='bg-gray-300 shadow-lg p-2  outline-0 text-xl'
                 value={formData.priority}
                onChange={(e)=> setFormData({...formData,priority:e.target.value})}
                >
                   <option value="">Select Priority</option>
                    <option value="Low">Low</option>
                     <option value="Medium">Medium</option>
                      <option value="High">High</option>
                </select>
            </div>
             <div className='flex flex-col p-4'>
                <label htmlFor="">Status</label>
                <select name="status" id="" className='bg-gray-300 shadow-lg p-2  outline-0 text-xl'
                 value={formData.status}
                onChange={(e)=> setFormData({...formData,status:e.target.value})}
                >
                   <option value="">Select Status</option>
                    <option value="open">Open</option>
                     <option value="In Progress">In Progress</option>
                      <option value="Complete">Complete</option>
                </select>
            </div>

             <div className='flex flex-col p-4'>
                <button className='bg-blue-500 text-white text-center p-3 cursor-pointer text-xl'>
                Create Feature </button>
            </div>
        </form>

      </div>
    </div>
            
        )}

        <Button setOpenModal={setOpenModal}/>
        
    </div>
  )
}
