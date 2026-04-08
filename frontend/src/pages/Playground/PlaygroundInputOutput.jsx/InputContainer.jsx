import React, { useContext, useRef, useState } from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faDownload,
    faUpload
} from "@fortawesome/free-solid-svg-icons";
import { InputOutputContext } from '../../../context/InputOutput/InputOutputProvider';

const InputContainer = () => {
  const [input, setInput] = useState("");
    const inputRef = useRef();
    const {InputOutputFeature} = useContext(InputOutputContext)
  const importInput = (e) => {
    const file = e.target.files[0];
        if (!file) return;

        // Get extension and check validity
        const extension = file.name.split('.').pop().toLowerCase();
        const validExtensions = ["txt"];
        const isTextFile = file.type.includes("text") || validExtensions.includes(extension);

        if (isTextFile) {
            const fileReader = new FileReader();
            fileReader.readAsText(file);
            // Use arrow function to maintain scope
            fileReader.onload = (event) => {
                const content = event.target.result;
                console.log("File Content Loaded:", content);
                setInput(content);
                inputRef.current = content;
                InputOutputFeature.setInput(inputRef.current)
            };

            fileReader.onerror = (err) => {
                console.error("Error reading file:", err);
            };

            //fileReader.readAsText(file);
        } else {
            alert("Please choose a supported file (.txt only)");
        }

        // Reset input so you can re-upload the same file if needed
        e.target.value = "";
  }

  const onChangeInput = (e) => {
    setInput(e.target.value)
    inputRef.current = e.target.value
    InputOutputFeature.setInput(inputRef.current)
  }
  return (
    <div>
    <div className='bg-[#faf9f5] border-b h-[4rem] flex flex-row justify-between items-center px-2'>
        <span className='text-xl font-bold'>Input:</span>
            <div className='hover:cursor-pointer transition-all duration-200'>  
                  <label htmlFor="inputFile" className='hover:cursor-pointer transition-all duration-200'>
                      <span className='mr-4 text-xl'><FontAwesomeIcon icon={faDownload} /></span>
                        <span className='text-xl'>Import Input</span>
                  </label>
                  <input type="file" id='inputFile' style={{display:"none"}} onChange={importInput} />
            </div>
        
    </div>
    <div className='h-[19.2rem]'>
        <textarea value={input} onChange={onChangeInput} className='px-2 text-xl h-[19.2rem] outline-none w-full leading-6' placeholder='Enter input'></textarea>
    </div>
    </div>
  )
}

export default InputContainer
