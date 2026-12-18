import React from 'react'

const AdminDashboard = () => {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-2xl font-bold text-gray-500'>Welcome To IMSU Exam Prep</h1>
        <p className='mt-1 text-sm text-gray-500'>Here's an overview of your examination platform</p>
      </div>

      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
        {[
            { title: "Total Students", value: "0"},
            { title: "Total Courses", value: "0"},
            { title: "Total Questions", value: "0"},
            { title: "Active Exams", value: "0"},
             ].map(( item ) => (
                  <div key={item.title} className='rounded-xl border border-gray-100 bg-white p-6 shadow-sm'>
                      <p className='text-sm text-gray-500'>{item.title}</p>
                      <h2 className='mt-3 text-3xl font-bold text-gray-900'>{item.value}</h2>
                  </div> 
             )) }
      </div>

      <div className='rounded-xl border border-gray-100 bg-white p-6 shadow-sm'> 
          <h2 className='text-lg font-semibold text-gray-900'>Recent Activities</h2>
          <p className='mt-2 text-sm text-gray-500'>No recent activities yet</p>
      </div>
    </div>
  )
}

export default AdminDashboard
