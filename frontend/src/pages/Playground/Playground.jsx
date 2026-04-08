
import React from 'react'
import { useParams } from "react-router";
import PlaygroundContainer from './PlagroundContainer/PlaygroundContainer';

const Playground = () => {
  const params = useParams()
  return (
    <div>
      <PlaygroundContainer params={params} />
    </div>
  )
}

export default Playground
