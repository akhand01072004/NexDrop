import React from 'react'

const HomeSectionCard = () => {
  return ( 
    <div className='cursor-pointer flex flex-col bg-white rounded-lg items-center shadow-lg overflow-hidden w-[15rem] mx-3'>
        <div className='h-[13rem] w-[10rem]'>
            <img className='object-cover object-top w-full h-full' src="https://cdn.shopify.com/s/files/1/0839/1806/1866/files/ITMSH08774LS-Dark-Green_02_c79c047d-e2ef-4bc9-954f-e2e88acdae32.jpg?v=1743072737&width=700" alt="" />
        </div>

        <div className='p-4'>
            <h3 className='text-gray-900 font-medium text-lg'>Nofilter</h3>
            <p className='mt-2 text-gray-500 text-sm'>Men Solid Pure Cotton Straight Kurta</p>
        </div>

    </div>
  )
}

export default HomeSectionCard