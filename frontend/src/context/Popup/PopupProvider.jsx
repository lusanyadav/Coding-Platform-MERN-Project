import React, { createContext, useState } from 'react'

export const popupConstant = {
    CREATE_PLAYGROUND: "CREATE_PLAYGROUND",
    CREATE_FOLDER: "CREATE_FOLDER",
    EDIT_FOLDER: "EDIT_FOLDER",
    EDIT_FILE: "EDIT_FILE",
    CREATE_FOLDER_PLAYGROUND:"CREATE_FOLDER_PLAYGROUND"
    
}
export const PopupContext = createContext();
const PopupProvider = (props) => {
    const [popup, setPopup] = useState(null);
    const [popupPayload, setPopupPayload] = useState(null);
    const [popupFilePayload, setPopupFilePayload] = useState(null)
    const closePopup = () => {
        setPopup(null);
        setPopupPayload(null);
        setPopupFilePayload(null);
    }
    const popupFeature = {
        openPopup: setPopup,
        closePopup,
        activePopup: popup,
        popupPayload,
        setPopupPayload,
        popupFilePayload,
        setPopupFilePayload
     }
  return (
      <PopupContext.Provider value={popupFeature} >
          {props.children}
    </PopupContext.Provider>
  )
}

export default PopupProvider
