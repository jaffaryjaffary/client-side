
import './App.css'
import { CiSearch } from "react-icons/ci";
import { Home } from './components/Home';


function App() {


  return (
    <>
       <div>
        <div className='flex items-center justify-between p-3 fixed w-full bg-white shadow-lg'>
               <h1 className='text-2xl font-semibold'>FeaturesApp</h1>

            
              <span className='flex items-center gap-2 bg-blue-100 p-2 rounded-2xl'><CiSearch  size={24}/>
                <input type="text" placeholder='Search by Status' className='outline-0 w-full' />
              </span>
            
        </div>
          <Home/>
       </div>
    </>
  )
}

export default App
