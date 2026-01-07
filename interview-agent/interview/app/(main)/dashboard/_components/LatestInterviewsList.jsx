"use client"

import { useUser } from '@/app/provider';
import { Button } from '@/components/ui/button';
import { supabase } from '@/services/supabaseClient';
import { Camera, CameraIcon, Video } from 'lucide-react';
import React, { useEffect, useState } from 'react'; 
import InterviewCard from './InterviewCard';

function LatestInterviewsList() {
  const [interviewsList, setInterviewsList] = useState([]);
  const {user}=useUser();

  useEffect(()=>{
      user && GetInterviewList();
  },[user])

  const GetInterviewList=async()=>{
      let {data: Interviews, error}=await supabase
      .from('Interviews')
      .select('*')
      .eq('userEmail', user?.email)
      .order('id',{ascending:false})
      .limit(6)

    console.log(Interviews);
    setInterviewsList(Interviews);
  }

  
  return (
    <div className='my-5'>
      <h2 className='font-bold text-2xl'> Previously Created Interviews</h2>

      {interviewsList?.length==0 && <div className='p-5 flex flex-col gap-3 items-center bg-white p-5 border-2 rounded-2xl'>
            <Video className='h-10 w-10 text-primary' />
            <h2> You don't have any interview created! </h2>
            <Button> + Create New Interveiw</Button>

      </div>}

      {interviewsList && 
        <div className='grid grid-cols-2 xl:grid-cols-3 gap-5 mt-3'>
          {interviewsList.map((interview, index)=>(
            <InterviewCard interview={interview} key={index}/>
          ))}
        </div>

      }
    </div>
  )
}

export default LatestInterviewsList