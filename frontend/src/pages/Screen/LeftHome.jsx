import React, { useContext } from 'react'
import { popupConstant, PopupContext } from '../../context/Popup/PopupProvider'

const LeftHome = () => {
  const popupFeature = useContext(PopupContext)
  const openCreatePlaygroundPopup = () => {
    popupFeature.openPopup(popupConstant.CREATE_PLAYGROUND)
  }
  return (
    <div className='w-[90%]'>
      <div className="h-full bg-[#1e1e1e] flex justify-center items-center">
              <div className='flex flex-col justify-center items-center gap-3 text-[#faf9f5]'>
                  <img src="CodingLogo.png" alt="" className='w-[8rem]' />
                  <h1 className='font-extrabold text-3xl text-[#faf9f5] font-stretch-95%'>Code Deck</h1>
                  <h2 className='font-light text-xl text-[#faf9f5] '>Code. Compile. Debug</h2>
                  <button onClick={openCreatePlaygroundPopup} className='flex justify-center items-center border p-1 w-[16rem] bg-[#faf9f5] text-black rounded-3xl hover:cursor-pointer transition-all duration-200'>
                      <span className='font-bold text-2xl mr-1 mb-1'>+</span>
                      <span>Create New Playground</span>
                  </button>
              </div>
        </div>
    </div>
  )
}

export default LeftHome
