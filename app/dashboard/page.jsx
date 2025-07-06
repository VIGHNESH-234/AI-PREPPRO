import AddNewinterview from '@/components/AddNewinterview'

import React from 'react'
import InterviewList from './_components/InterviewList'

function Dashboard() {
  return (
    <div className='p-10'>
      <h2 className='font-bold text-2xl'>Dashboard</h2>
      <h2 className='text-gray-700'>Create and Start your AI Mock Interview</h2>
      <div className='grid grid-cols-2 md:grid-cols-4 my-5 '>
        <AddNewinterview/>
      </div>

      {/*previous*/}
      <InterviewList/>
    </div>
  )
}

export default Dashboard