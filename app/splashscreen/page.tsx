import React from 'react'
//import Image from 'next/image'

const splashScreen = () => {
  /* return (
    <div >
    <div className=' flex flex-col md:flex-row items-center gap-2 justify-center p-70'>
<svg width="158" height="159.179" viewBox="0 0 158 159.179" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g>
    <path d="M0 58C0 25.9675 25.9675 0 58 0C90.0325 0 116 25.9675 116 58C116 90.0325 90.0325 116 58 116C25.9675 116 0 90.0325 0 58Z" fill="#EAF5EE" fill-rule="evenodd" transform="translate(20.636 0)" />
    <path d="M0 27C0 27 57 0 57 0L114 27L57 54C57 54 0 27 0 27Z" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(21.636 24)" />
    <path d="M0 0C0 0 0 26 0 26C20 41 44 41 64 26C64 26 64 0 64 0" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(46.636 65)" />
    <path d="M0 0L0 36" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(135.636 51)" />
  </g>
</svg>
    </div>
<div>
       <h1 className='font-semibold font-sans text-xl -mt-15 whitespace-nowrap'>IMSU Exam Prep</h1>
      <p className=' text-sm font-normal whitespace-nowrap '>Your academic success starts here</p>
    </div>
    </div>
  )*/

      return (
        <main className='min-h-screen w-full bg-white flex items-center justify-center px-5 py-10'>
          <section className='w-full max-w-md flex flex-col items-center text-center'>
            <div className='mb-6'>
            <svg className='w-18 h-18 md:w-24 md:h-24 object-contain' width="158" height="159.179" viewBox="0 0 158 159.179" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g>
                   <path d="M0 58C0 25.9675 25.9675 0 58 0C90.0325 0 116 25.9675 116 58C116 90.0325 90.0325 116 58 116C25.9675 116 0 90.0325 0 58Z" fill="#EAF5EE" fill-rule="evenodd" transform="translate(20.636 0)" />
                   <path d="M0 27C0 27 57 0 57 0L114 27L57 54C57 54 0 27 0 27Z" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(21.636 24)" />
                   <path d="M0 0C0 0 0 26 0 26C20 41 44 41 64 26C64 26 64 0 64 0" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(46.636 65)" />
                   <path d="M0 0L0 36" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(135.636 51)" />
                   </g>
              </svg> 
            </div>
            <h1 className='text-2xl md:text-3xl font-bold text-grey-800 whitespace-nowrap tracking-tight'>IMSU Exam Prep</h1>
            <p className='mt-3 text-sm md:text-base text-grey-400'>Your academic success starts here.</p>

            <div className='mt-28 md:mt-40 w-24 md:w-32'>
              <div className='h-1.5 w-full bg-grey-100 rounded-full overflow-hidden'>
                <div className='h-full w-2/3 bg-emerald-600 rounded-full animate-pulse' />
              </div>
            </div>

            <p className='mt-5 text-xs md:text-sm text-grey-400'>Preparing your learning experience</p>
          </section>
        </main>
      )
}

export default splashScreen


/** <svg className='w-18 h-18 md:w-24 md:h-24 object-contain' width="158" height="159.179" viewBox="0 0 158 159.179" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g>
                   <path d="M0 58C0 25.9675 25.9675 0 58 0C90.0325 0 116 25.9675 116 58C116 90.0325 90.0325 116 58 116C25.9675 116 0 90.0325 0 58Z" fill="#EAF5EE" fill-rule="evenodd" transform="translate(20.636 0)" />
                   <path d="M0 27C0 27 57 0 57 0L114 27L57 54C57 54 0 27 0 27Z" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(21.636 24)" />
                   <path d="M0 0C0 0 0 26 0 26C20 41 44 41 64 26C64 26 64 0 64 0" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(46.636 65)" />
                   <path d="M0 0L0 36" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(135.636 51)" />
                   </g>
              </svg> */