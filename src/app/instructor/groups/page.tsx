'use client';
import React, { useEffect, useState } from 'react';
import Taple_SHared from '../../shared/Taple_SHared';
import {
 
  FaPlus,
} from "react-icons/fa";
import { axiosInstance } from '@/services/api';
import { GroupService } from '@/services/group.service';
import { useAppSelector } from '@/store/hooks';
import axios from 'axios';
import Confirmation from '@/app/shared/Confirmation';


const Groups = () => {
  const dummyRows = [
    {
      id: 1,
      name: "Product 1",
      image: "https://via.placeholder.com/150",
      price: "$10",
      description: "This is the first product",
      category: [{ name: "Category A" }]
    },
    {
      id: 2,
      name: "Product 2", 
      image: "https://via.placeholder.com/150",
      price: "$20",
      description: "This is the second product",
      category: [{ name: "Category B" }]
    },
    {
      id: 3,
      name: "Product 2", 
      image: "https://via.placeholder.com/150",
      price: "$20",
      description: "This is the second product",
      category: [{ name: "Category B" }]
    }
  ];

 
  const handleView = (item: any) => {
    console.log("View:", item);
  };
  const handleEdit = (item: any) => {
    console.log("Edit:", item);
  };
  let [State_Confirmation, setStateConfirmation] = useState(false);
  let [itemConfirmation, setItemConfirmation] = useState<any>(null);
  const handleConfirmation = (item: any) => {
    setStateConfirmation(true);
    setItemConfirmation(item);
  };
  const handleDELETE = () => {
    try {
      let res=axios.delete(`https://upskilling-egypt.com:3005/api/group/${item._id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("tokenn")}`,
        },
      });
      
     
   

      
    } catch (error) {
      console.log("Error deleting group:", error);
     
      
    }
  };
  let [stateExams, setStateExams] = React.useState<any[]>([]);
  let T_Head=['name','max_students','status','_id','instructor','students'];
const token = useAppSelector((state) => state.auth.user?.token);
 const FunGetAll = async () => {
    try {
      const tokenn = localStorage.getItem("tokenn");
      if (!tokenn) {
        console.warn("No token found in localStorage");
        return;
      }
      const res = await axios.get('https://upskilling-egypt.com:3005/api/group', {
        headers: {
          Authorization: `Bearer  ${tokenn}`,
        },
      }
      )
      console.log("res", res.data);
        setStateExams(res.data);
      
    } catch (error) {
      console.error("Error fetching groups:", error);
    }
  };
useEffect(() => {
  FunGetAll()
}, []);
 console.log(stateExams , "stateExams")




  return (
    <div >
      <div  >
        <div className="flex justify-end">
           <button className="flex items-center gap-2 border border-gray-300 px-3 md:px-4 py-1.5 rounded-full hover:bg-gray-100 transition text-xs md:text-sm font-medium">
                <FaPlus className="w-4 h-4 text-end flex" />
                <span className="hidden sm:inline">New quiz</span>
              </button>
        </div>
       
        <div className='mt-10' >
          <Taple_SHared
         
            rows={stateExams ? stateExams : dummyRows}
            funView={handleView}
            funEdit={handleEdit}
            funDelete={handleConfirmation}
           T_Head={T_Head}
          />
          {State_Confirmation &&(
            <Confirmation
              HeadetTitlw="Are you sure you want to delete this group?"
              SecondMessage="This action cannot be undone."
              funSAVE={() => {
               handleDELETE()
           
                  
              }}
             
            />
            
          )}
    

        </div>
        
      </div>
    </div>
  );
};

export default Groups;