import React, { createContext, useRef } from 'react'


export const InputOutputContext = createContext()
const InputOutputProvider = (props) => {
    const inputRef = useRef("")
  const outputRef = useRef("")
  const mainUserOutputRef = useRef("")
    const setInput = (input) => {
        inputRef.current = input;
    }
    const setOutput = (output) => {
        outputRef.current = output
    }
  const setMainUserOutput = (output) => {
      mainUserOutputRef.current = output
    }
    const InputOutputFeature = {
        inputRef,
        outputRef,
        mainUserOutputRef,
        setInput,
        setOutput,
        setMainUserOutput
    }
  return (
    <InputOutputContext.Provider value={InputOutputFeature}>
      {props.children}
    </InputOutputContext.Provider>
  )
}

export default InputOutputProvider
