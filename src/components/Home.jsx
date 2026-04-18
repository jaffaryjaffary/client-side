import { FaTrashAlt } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { Form } from './Form';
import { useEffect, useState } from "react";
import axios from "axios";
import { Update } from "./Update";

const initialValue={
    title:'',
    description: '',
    status: '',
    priority: ''
}


export const Home = () => {
     const [features, setFeatures] = useState([]);
      const [openModal, setOpenModal] = useState(false)
      const [formData,setFormData] = useState(initialValue)
       const [openUpdateModal, setOpenUpdateModal] = useState(false)
    
   
     
     

   useEffect(() => {
   const fetchFeatures = async () => {
      try {
         const res = await fetch("http://localhost:5000/tracker");
         const data = await res.json();
         setFeatures(data);
      } catch (error) {
         console.error(error);
      }
   };

   fetchFeatures();
}, []);



   
  // const features = await getFeatures();
  // console.log(features)

  

  const HandleDelete = async (id) => {

  const confirmDelete = window.confirm("Are you sure you want to delete this feature?");

  if (!confirmDelete) return;

    await axios.delete(`http://localhost:5000/tracker/${id}`);
     window.location.reload();
    
  };


 
 const HandleEdit = async(getId)=>{
    setFormData({
      title:getId?.title,
      description:getId?.description,
      priority:getId?.priority,
      status:getId?.status
    })

   
      

  setOpenUpdateModal(true)

 }

  

  return (

   
    <div className='p-6'>
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-20'>
            {features.map(item =>
           
            <div className='border p-3' key={item?.id}>
                <h1 className='text-xl font-semibold'>{item?.title}</h1>
                <p className='text-sm text-gray-600'>{item?.description}</p>
                <span className='flex items-center gap-2'>Priority:<small className='text-sm'>{item?.priority}</small></span>
                  <span className='flex items-center gap-2'>Status:<small className='text-sm'>{item?.status}</small></span>
                  <div className='flex items-center justify-between'>
                    <h1 className='text-gray-400'> {item?.date
    ? new Date(item.date.replace(" ", "T")).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : ""}</h1>

                    <div className='flex items-center gap-2'>
                     <FaTrashAlt className='cursor-pointer' onClick={()=> HandleDelete(item?.id)}/>
                     <MdEdit className='cursor-pointer ' onClick={()=>HandleEdit(item)}/>
                    </div>
                  </div>
               
         
            </div>
              )}  
           
            
        </div>

        <Form openModal={openModal} setOpenModal={setOpenModal} formData={formData} 
        setFormData={setFormData} initialValue={initialValue}/>
        <Update openUpdateModal={openUpdateModal} setOpenUpdateModal={setOpenUpdateModal} formData={formData} fetchFeatures/>
    </div>
  )
}
