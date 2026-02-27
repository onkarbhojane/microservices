import React from 'react'

export const CreateSnippet = () => {
  return (
    <div className='mt-8'>
        <form action="">
            <input type="text" placeholder='Title' className='border-2 border-gray-300 rounded-md p-2 w-full mb-4' />
            <textarea placeholder='Code' className='border-2 border-gray-300 rounded-md p-2 w-full mb-4' rows={10}></textarea>
            <button type='submit' className='bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer'>Create Snippet</button>
        </form>
    </div>
  )
}
