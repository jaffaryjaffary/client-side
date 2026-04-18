import { IoMdClose } from "react-icons/io";
import axios from 'axios';





export const Update = ({openUpdateModal, setOpenUpdateModal,formData,setFormData,initialValue,getcurrentId,fetchFeatures}) => {
    
    
    


    
    

const HandleSubmit=async(e)=> {

    e.preventDefault()
   
              await axios.put(
          `http://localhost:5000/tracker/${getcurrentId.id}`,formData
          
          
        );

    setOpenUpdateModal(false)
    setFormData(initialValue)
    window.location.reload();

     

    }
     
      
   

   
    


  

  
  return (

    <div>

     {openUpdateModal &&(

        <div className='absolute top-0 bottom-0 right-0 left-0 flex items-center justify-center h-[1000px] bg-black opacity-85 '>
       
      <div className='flex flex-col bg-white shadow-lg w-90 lg:w-120'>
        <div className='flex items-center justify-between p-4'>
            <h1 className='text-xl font-bold'>Update Feature</h1>
            <IoMdClose  onClick={()=> setOpenUpdateModal(false)} className='cursor-pointer'/>
        </div>
       
       
        <form onSubmit={HandleSubmit}>
            <div className='flex flex-col p-4'>
                <label htmlFor="">Title</label>
                <input type="text" name='title' placeholder='Enter title name' 
                className='bg-gray-300 shadow-lg p-2  outline-0  text-xl '
                defaultValue={fetchFeatures?.title}
                // value={formData.title}
                // onChange={(e)=> setFormData({...formData,title:e.target.value})}
                />
            </div>
            <div className='flex flex-col p-4'>
                <label htmlFor="">Description</label>
                <input type="text" name='description' placeholder='Enter discription' className='bg-gray-300 shadow-lg p-2  outline-0 text-xl'
                //  value={formData.description}
                // onChange={(e)=> setFormData({...formData,description:e.target.value})}
                />
            </div>
             <div className='flex flex-col p-4'>
                <label htmlFor="">Priority</label>
                <select name="priority" id="" className='bg-gray-300 shadow-lg p-2  outline-0 text-xl'
                //  value={formData.priority}
                // onChange={(e)=> setFormData({...formData,priority:e.target.value})}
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
                //  value={formData.status}
                // onChange={(e)=> setFormData({...formData,status:e.target.value})}
                >
                   <option value="">Select Status</option>
                    <option value="open">Open</option>
                     <option value="In Progress">In Progress</option>
                      <option value="Complete">Complete</option>
                </select>
            </div>

             <div className='flex flex-col p-4'>
                <button className='bg-blue-500 text-white text-center p-3 cursor-pointer text-xl'>
                 Update Feature</button>
            </div>
        </form>

      </div>
    </div>
            
        )}

        
        
    </div>
  )
}
