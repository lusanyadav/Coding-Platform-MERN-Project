import React, { useContext, useEffect, useRef } from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faDownload,
    faFeatherPointed,
    faMaximize,
    faUpload,
    faPlay
} from "@fortawesome/free-solid-svg-icons";
import Editor from '@monaco-editor/react';
import { useState } from 'react';
import { PlaygroundContext } from '../../../context/Playground/PlaygroundProvider';
import { playgroundSubmission } from '../PlaygroundSubmission/PlaygroundSubmission';
import { InputOutputContext } from '../../../context/InputOutput/InputOutputProvider';
const editorOptions = {
    fontSize: 20
}
const PlaygroundEditor = ({ params }) => {
    const { fileId, folderId } = params
    const playgroundFreature = useContext(PlaygroundContext);
    console.log(fileId, "=====", folderId);
    const codeRef = useRef();
    const [theme, setTheme] = useState("vs-dark")
    const [fileExtension, setfileExtension] = useState("cpp")
    const [code, setCode] = useState(() => {
        const tempCode = playgroundFreature.getDefaultCode(fileId, folderId);
        codeRef.current = tempCode;
        return tempCode
    });
    const InputOutputFeature = useContext(InputOutputContext);
    const [showLoader, setShowLoader] = useState(false)
    const [language, setLanguage] = useState(() => {
        const lang = playgroundFreature.getLanguage(fileId, folderId);
        if (lang === "C++") {
            setfileExtension("cpp")
            return "cpp";
        }
        else if (lang === "JavaScript") {
            setfileExtension("js")
            return "js";
        }
        else if (lang === "Java") {
            setfileExtension("java")
            return "java"
        }
        setfileExtension("py")
        return "py"
    });
    //console.log(language)
    // const setDefaultCode = () => {
    //     const defaultCode = playgroundFreature.getDefaultCode(fileId, folderId);
    //     setCode(defaultCode)
    //     codeRef.current = defaultCode
    // }
    // useEffect(() => {
    //     setDefaultCode();
    // }, [fileId, folderId])
    
    // const handleKeyDown = (e) => {
    //     if (e.key === 'Tab') {
    //         e.preventDefault(); // Stop focus from moving to InputContainer
            
    //         const start = e.target.selectionStart;
    //         const end = e.target.selectionEnd;

    //         // Set textarea value: text before + tab + text after
    //         e.target.value = e.target.value.substring(0, start) + "\t" + e.target.value.substring(end);

    //         // Put caret back in the right position
    //         e.target.selectionStart = e.target.selectionEnd = start + 1;
    //     }
    // };

    const onChangeCode = (newCode) => {
        setCode(newCode)
        codeRef.current = newCode;
    }
    
    const importCode = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Get extension and check validity
        const extension = file.name.split('.').pop().toLowerCase();
        const validExtensions = ["cpp", "js", "py", "java", "txt", "html", "css"];
        const isTextFile = file.type.includes("text") || validExtensions.includes(extension);

        if (isTextFile) {
            const fileReader = new FileReader();
            fileReader.readAsText(file);
            // Use arrow function to maintain scope
            fileReader.onload = (event) => {
                const content = event.target.result;
                console.log("File Content Loaded:", content);
                setCode(content);
                codeRef.current = content;
            };

            fileReader.onerror = (err) => {
                console.error("Error reading file:", err);
            };

            //fileReader.readAsText(file);
        } else {
            alert("Please choose a supported program file (.cpp, .js, .py, .java, etc.)");
        }

        // Reset input so you can re-upload the same file if needed
        e.target.value = "";
    };
    const exportCode = () => {
        const newCode = codeRef.current?.trim();
        if (!newCode) {
            alert("Please write code before exporting....");
            return;
        }

        const codeBlob = new Blob([newCode], { type: "text/plain" });
        const downloadUrl = URL.createObjectURL(codeBlob);
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = `code.${fileExtension}`;
        link.click();
          
    }
    const onChangeLanguage = (e) => {
        setLanguage(e.target.value)
        setfileExtension(e.target.value)
        let tempLanguage = e.target.value;
        if (tempLanguage === "cpp") {
            tempLanguage = "C++";
        }
        else if (tempLanguage === "java") {
            tempLanguage = "Java"
        }
        else if (tempLanguage === "js") {
            tempLanguage = "JavaScript"
        }
        else {
            tempLanguage = "Python"
        }
        playgroundFreature.updateLanguage(fileId, folderId, tempLanguage);
        const tempCode = playgroundFreature.getDefaultCode(fileId, folderId);
        codeRef.current = tempCode;
        setCode(tempCode)
    }
    const onChangeTheme = (e) => {
        setTheme(e.target.value)
    }
    const onSaveCode = () => {
        let tempLanguage = language;
        if (tempLanguage === "cpp"){
            tempLanguage = "C++";
        }
        else if (tempLanguage === "java") {
            tempLanguage = "Java"
        }
        else if (tempLanguage === "js") {
            tempLanguage = "JavaScript"
        }
        else {
            tempLanguage = "Python"
        }
        playgroundFreature.saveCode(fileId, folderId, tempLanguage, codeRef.current);
        alert("Code saved successfully...!")
    }

    const fullScreen = () => {
        
    }
    const callback = ({apiStatus, data, message}) => {
        if (apiStatus === "loading") {
            setShowLoader(true)
        }
        else if (apiStatus === "error") {
            InputOutputFeature.setMainUserOutput("Something went wrong...!")
            setShowLoader(false)
        }
        else {
            if (data.status.id === 3) {
                InputOutputFeature.setMainUserOutput(atob(data.stdout))
            }
            else {
                InputOutputFeature.setMainUserOutput(atob(data.stderr))
            }
            setShowLoader(false)
            
        }
    }
    const onRunCode = () => {
        playgroundSubmission({
            code: codeRef.current,
            language,
            callback,
            stdin: InputOutputFeature.inputRef.current,
        })
    }
  return (
    <div className='w-[60rem]'>
        <div className='bg-[#faf9f5] border-b border-r h-[4rem] flex flex-row justify-between items-center px-6'>
                <div className='flex flex-row items-center gap-6'>
                  <span className='text-xl font-bold'>File Name</span>
                  <span className='hover:cursor-pointer transition-all duration-200'><FontAwesomeIcon icon={faFeatherPointed} /></span>
                  <span onClick={onSaveCode} className='py-1 px-2 border hover:cursor-pointer hover:bg-[#0f0f0e] hover:text-[#f7f6f2] transition-all duration-200 rounded-md'>Save Code</span>
              </div>
              <div className='flex flex-row items-center gap-6'>
                  <select onChange={onChangeLanguage} value={language} name="languageNameField" id="languageName" className='outline-none hover:cursor-pointer h-[2rem] px-2 border rounded-md transition-all duration-200'>
                      <option value="">Select Language</option>
                      <option value="cpp">C++</option>
                      <option value="java">Java</option>
                      <option value="js">JavaScript</option>
                      <option value="py">Python</option>
                  </select>
                  <select onChange={onChangeTheme} value={theme} name="themeNameField" id="themeName" className='outline-none hover:cursor-pointer h-[2rem] px-2 border rounded-md transition-all duration-200'>
                      <option value="">Select Theme</option>
                       <option value="vs-dark">VS Code Dark</option>
                      <option value="vs-light">VS Code Light</option>
                      <option value="hc-black">HC Black</option>
                  </select>
                </div>
          </div>
          <div className='h-[76.33vh] border-r'>
              <Editor
                    height={"100.04%"} 
                    width={"100%"} 
                    defaultLanguage="javascript" 
                    defaultValue="// some comment"
                    options={{
                    automaticLayout: true, // This is the most important setting
                    }}
                  onChange={onChangeCode}
                  options={editorOptions}
                  theme={theme}
                  value={code}
              />
        </div>
          <div className='bg-[#faf9f5] border-t border-r border-b h-[4rem] flex flex-row justify-between items-center px-6'>
              <div onClick={fullScreen} className='py-2 px-2 border hover:cursor-pointer hover:bg-[#0f0f0e] hover:text-[#f7f6f2] transition-all duration-200 rounded-md'>
                      <span className='mr-2'><FontAwesomeIcon icon={faMaximize} /></span>
                      <span>Full Screen</span>
                  </div>
              <div className='py-2 px-2 border hover:cursor-pointer hover:bg-[#0f0f0e] hover:text-[#f7f6f2] transition-all duration-200 rounded-md'>
                  <label htmlFor="importCode" className='hover:cursor-pointer transition-all duration-200'>
                      <span className='mr-2'><FontAwesomeIcon icon={faDownload} /></span>
                      <span>Import Code</span>
                  </label>
                  <input type="file" id='importCode' style={{display:"none"}} onChange={importCode} />
                  </div>
                  <div onClick={exportCode} className='py-2 px-2 border hover:cursor-pointer hover:bg-[#0f0f0e] hover:text-[#f7f6f2] transition-all duration-200 rounded-md'>
                      <span className='mr-2'><FontAwesomeIcon icon={faUpload} /></span>
                      <span>Export Code</span>
                  </div>
            <div onClick={onRunCode} className='py-2 px-2 border hover:cursor-pointer hover:bg-[#0f0f0e] hover:text-[#f7f6f2] transition-all duration-200 rounded-md'>
                   <span className='mr-2'><FontAwesomeIcon icon={faPlay} /></span>
                      <span>Run Code</span>
            </div>
          </div>
          {showLoader && 
            <div className='flex flex-row justify-center items-center border-red-500 border text-red-600 left-0 right-0 bottom-0 top-0 bg-gray-900/40 fixed'>
                <div className='w-12 h-12 rounded-full border-6 border-blue-600 border-t-blue-400 animate-spin'>
                    
                </div>
            </div>
          }
    </div>
  )
}

export default PlaygroundEditor
