import React, { useContext } from 'react'
import { popupConstant, PopupContext } from '../../context/Popup/PopupProvider'
import CreatePlaygroundPopup from './CreatePlaygroundPopup'
import CreateFolderPopup from './CreateFolderPopup'
import EditFolderPopup from './EditFolderPopup'
import EditFilePopup from './EditFilePopup'
import CreateFolderPlaygroundPopup from './CreateFolderPlaygroundPopup'

const Popup = () => {
    const popupFeature = useContext(PopupContext)
  return (
    <div>
      {popupFeature.activePopup === popupConstant.CREATE_PLAYGROUND && <CreatePlaygroundPopup />}
      {popupFeature.activePopup === popupConstant.CREATE_FOLDER && <CreateFolderPopup />}
      {popupFeature.activePopup === popupConstant.EDIT_FOLDER && <EditFolderPopup />}
      {popupFeature.activePopup === popupConstant.EDIT_FILE && <EditFilePopup />}
      {popupFeature.activePopup === popupConstant.CREATE_FOLDER_PLAYGROUND && <CreateFolderPlaygroundPopup />}
    </div>
  )
}

export default Popup
