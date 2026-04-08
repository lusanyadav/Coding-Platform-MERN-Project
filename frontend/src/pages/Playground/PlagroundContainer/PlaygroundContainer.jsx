import React, { useCallback } from 'react'
import PlaygroundHeader from '../PlagroundHeader/PlaygroundHeader'
import PlagroundInputOutput from '../PlaygroundInputOutput.jsx/PlagroundInputOutput'
import PlaygroundEditor from '../PlaygroundEditor/PlaygroundEditor'

const PlaygroundContainer = ({ params }) => {
  return (
    <div className='w-full max-h-screen'>
          <PlaygroundHeader />
          <div className='flex flex-row justify-between'>
        <PlaygroundEditor params={params} />
        <PlagroundInputOutput />
          </div>
          
          
          
    </div>
  )
}

export default PlaygroundContainer
