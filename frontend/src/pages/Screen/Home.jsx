import React from 'react'
import LeftHome from './LeftHome'
import RightHome from './RightHome'
import Popup from '../CreatePopup/Popup'

const Home = () => {
  return (
      <div className='grid w-[100vw] bg-[#faf9f5] grid-cols-2 grid-rows-1'>
        <LeftHome/>
        <RightHome />
        <Popup/>
      </div>
  )
}

export default Home
