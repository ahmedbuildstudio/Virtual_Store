import React from 'react'
import { CgClose } from 'react-icons/cg'

const DisplayImage = ({
    imgUrl,
    onClose
}) => {
  return (
    <div className='fixed inset-0 z-[10000] bg-black/80 flex justify-center items-center p-4' onClick={onClose}>
        <div className='bg-white shadow-lg rounded-lg max-w-5xl mx-auto p-4' onClick={(e) => e.stopPropagation()}>
                <div className='w-fit ml-auto text-2xl hover:text-red-600 cursor-pointer mb-2' onClick={onClose}>
                    <CgClose/>
                </div>


                <div className='flex justify-center p-4 max-w-[80vh] max-h-[80vh]'>
                <img src={imgUrl} alt="Full size" className='max-w-full max-h-[70vh] object-contain'/>
                </div>
        </div>
    </div>
  )
}

export default DisplayImage

