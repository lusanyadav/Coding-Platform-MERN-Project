import React, { useContext, useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faDownload,
    faUpload
} from "@fortawesome/free-solid-svg-icons";
import { InputOutputContext } from '../../../context/InputOutput/InputOutputProvider';
const OutputContainer = ({ title }) => {
  const [output, setOutput] = useState("");
  const outputRef = useRef("");
  const InputOutputFeature = useContext(InputOutputContext)

  useEffect(() => {
  if (InputOutputFeature?.mainUserOutputRef?.current) {
    setOutput(InputOutputFeature.mainUserOutputRef.current);
    outputRef.current = InputOutputFeature.mainUserOutputRef.current;
  }
  }, [InputOutputFeature]);
  
  const exportOutput = () => {
    const newOutput = outputRef.current?.trim();
    if (!newOutput) {
        alert("Please run code....");
        return;
    }

    const outputBlob = new Blob([newOutput], { type: "text/plain" });
    const downloadUrl = URL.createObjectURL(outputBlob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "output.txt";
    link.click();
  }
  const onChangeOutput = (e) => {
    setOutput(e.target.value);
    outputRef.current = e.target.value;
    InputOutputFeature.setOutput(outputRef.current)
  }
  return (
    <div>
      <div className='bg-[#faf9f5] border-t border-b h-[4rem] flex flex-row justify-between items-center px-2'>
          <span className='text-xl font-bold'>Output:</span>
          <div onClick={exportOutput} className='hover:cursor-pointer transition-all duration-200'>  
              <span className='mr-4 text-xl'><FontAwesomeIcon icon={faUpload} /></span>
              <span className='text-xl'>Export Output</span>
        </div>
        
      </div>
      <div className='h-[19.55rem] bg-[#faf9f5]'>
        <textarea value={output} onChange={onChangeOutput} readOnly className='h-[19.55rem] bg-[#faf9f5] border-b outline-none w-full leading-6'></textarea>
      </div>
    </div>
  )
}

export default OutputContainer
