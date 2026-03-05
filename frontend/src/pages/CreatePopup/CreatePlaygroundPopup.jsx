import React, { useContext } from 'react'
import { useForm } from "react-hook-form"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { PopupContext } from '../../context/Popup/PopupProvider';
import { PlaygroundContext } from '../../context/Playground/PlaygroundProvider';

const CreatePlaygroundPopup = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const popupFeature = useContext(PopupContext)
  const playgroundFreature = useContext(PlaygroundContext)
  const cancelPopup = () => {
    popupFeature.closePopup()
  }
  const formSubmit = (data) => {
    playgroundFreature.createNewPlayground(data)
    popupFeature.closePopup()
  }
  return (
    <div>
      <div className='flex flex-row justify-center items-center border-red-500 border  left-0 right-0 bottom-0 top-0 bg-gray-900/40 fixed'>
        <form onSubmit={handleSubmit(formSubmit)}>
          <div className='border rounded-xl flex flex-col items-center shadow-2xl shadow-[#0f0f0e] bg-[#f7f6f2] border-black w-[40vw] min-h-[50vh] pb-10 bg-[#faf9f5]'>
          <div className='w-full'>
            <div className='flex flex-row justify-between items-center mx-10 mt-5'>
            <h1 className='text-2xl font-bold'>Create New Playground</h1>
            <div className='' onClick={cancelPopup}>
              <FontAwesomeIcon icon={faXmark} className='hover:cursor-pointer hover:scale-120 border rounded-md  text-xl mt-2 font-bold transition-all duration-200' />
            </div>
          </div>
          <div>
            <div className='flex flex-row justify-between mt-10 mx-10'>
              <label htmlFor="folderName" className='text-lg font-bold'>Enter Folder Name</label>
                  <div className='flex flex-col justify-between'>
                    <input
                      {...register("folderNameField", {
                        required: "Enter folder name",
                        minLength: {
                          value: 3,
                          message:"Minimum length should be atleast 3 character"
                        },
                        maxLength: {
                          value: 20,
                          message:"Maximum length should be atmost 25 character"
                        }
                      })}
                      type="text"
                      id='folderName'
                      className='outline-none w-[14vw] h-[2rem] leading-6 px-2 border rounded-md'
                    />
                    {errors.folderNameField && (
                    <p className="text-sm w-[14vw] text-red-600">
                      {errors.folderNameField.message}
                    </p>
                  )}
              </div>
            </div>
            <div className='flex flex-row justify-between mt-5 mx-10'>
              <label htmlFor="fileName" className='text-lg font-bold'>Enter File Name</label>
                  <div className='flex flex-col justify-between'>
                    <input
                {...register("fileNameField", {
                  required: "Enter file name",
                  minLength: {
                    value: 3,
                    message:"Minimum length should be atleast 3 character"
                  },
                  maxLength: {
                    value: 20,
                    message:"Maximum length should be atmost 25 character"
                  }
                })}
                type="text"
                id='fileName'
                className='outline-none w-[14vw] h-[2rem] leading-6 px-2 border rounded-md'
                  />
                  {errors.fileNameField && (
                    <p className="text-sm w-[14vw] text-red-600">
                      {errors.fileNameField.message}
                    </p>
                  )}
              </div>
            </div>
            <div className='flex flex-row justify-between mt-5 mx-10'>
              <label htmlFor="languageName" className='text-lg font-bold'>Language</label>
                  <div className='flex flex-col justify-between'>
                    <select
                      {...register("languageNameField", {
                      required:"Select programming language"
                      })}
                      id="languageName"
                      className='outline-none hover:cursor-pointer transition-all w-[14vw] duration-200 h-[2rem] leading-6 px-2 border rounded-md'>
                      <option value="">Select Language</option>
                      <option value="C++">C++</option>
                      <option value="Java">Java</option>
                      <option value="JavaScript">JavaScript</option>
                      <option value="Python">Python</option>
                        </select>
                        {errors.languageNameField && (
                          <p className="text-sm w-[14vw] text-red-600">
                            {errors.languageNameField.message}
                          </p>
                        )}
              </div>
            </div>
          </div>
          </div>
          <button type='submit' className="hover:cursor-pointer mx-auto border mt-10 w-[20vw] hover:bg-[#0f0f0e] hover:text-[#f7f6f2] transition-all duration-200 rounded-md px-2 py-1">
            submit
          </button>
        </div>
        </form>
      </div>
    </div>
  )
}

export default CreatePlaygroundPopup
