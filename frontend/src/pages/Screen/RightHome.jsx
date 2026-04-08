import React, { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolder,
  faTrash,
  faFeatherPointed,
} from "@fortawesome/free-solid-svg-icons";
import { PlaygroundContext } from "../../context/Playground/PlaygroundProvider";
import { popupConstant, PopupContext } from "../../context/Popup/PopupProvider";
import { useNavigate } from "react-router";

const RightHome = () => {
  const { folders } = useContext(PlaygroundContext);
  const popupFeature = useContext(PopupContext);
  const openCreateFolderPopup = () =>{
    popupFeature.openPopup(popupConstant.CREATE_FOLDER)
  }
  return (
    <div className="pb-10">
      <div className="h-screen bg-[#faf9f5] w-full overflow-y-auto px-2">
        <div className="flex  justify-between border-b mt-6 mr-10">
          <div className="text-2xl mb-2">
            <span className="mr-1">My</span>
            <span className="m-1 font-bold">Playground</span>
          </div>
          <div onClick={openCreateFolderPopup} className="mb-2 text-md hover:cursor-pointer transition-all duration-200">
            <span className="text-xl font-bold mr-1">+</span>
            <span>New Folder</span>
          </div>
        </div>
        {
          folders.map((folder, index) => {
            return <Folder folderTitle={folder.title} files={folder.files} key={index} id={folder.id} />
          })
        }
      </div>
    </div>
  );
};

const Folder = ({ folderTitle, files, id}) => {
  const playgroundFreature = useContext(PlaygroundContext);
  const popupFeature = useContext(PopupContext)
  const deleteFolder = () =>{
    playgroundFreature.deleteFolder(id);
  }
  const editFolder = () => {
    popupFeature.openPopup(popupConstant.EDIT_FOLDER);
    popupFeature.setPopupPayload(id);
  }
  const createFolderPlayground = () => {
    popupFeature.openPopup(popupConstant.CREATE_FOLDER_PLAYGROUND)
    popupFeature.setPopupPayload(id);
  }
  return (
    <>
      <div className="flex justify-between border-b mt-10 mr-10">
          <div className="text-xl mb-2">
            <span className="mr-1">
              <FontAwesomeIcon icon={faFolder} className="text-sky-500" />
            </span>
            <span className="m-1">{folderTitle}</span>
          </div>
          <div className="mb-2 text-md flex justify-center gap-5 items-center">
            <div onClick={deleteFolder} className="text-sm hover:cursor-pointer transition-all duration-200">
              <span>
                <FontAwesomeIcon icon={faTrash} />
              </span>
            </div>
            <div onClick={editFolder} className="text-sm hover:cursor-pointer transition-all duration-200">
              <span>
                <FontAwesomeIcon icon={faFeatherPointed} />
              </span>
            </div>
            <div onClick={createFolderPlayground} className="hover:cursor-pointer transition-all duration-200">
              <span className="text-xl font-bold mr-1">+</span>
              <span>New Playground</span>
            </div>
          </div>
      </div>
      {
        files.map((file, index) => {
          return <Files fileTitle={ file.title } language={file.language} key={index} fileId={file.id} folderId={id} />
        })
      }
    </>
  )
}

const Files = ({ fileTitle, language, fileId, folderId }) => {
  const navigate = useNavigate();
  const popupFeature = useContext(PopupContext);
  const playgroundFreature = useContext(PlaygroundContext)
  const editFile = (e) => {
    e.stopPropagation();
    popupFeature.openPopup(popupConstant.EDIT_FILE)
    popupFeature.setPopupPayload(folderId);
    popupFeature.setPopupFilePayload(fileId)
  }

  const deleteFile = (e) => {
    e.stopPropagation();
    playgroundFreature.deleteFile(fileId, folderId);
  }
  const navigateToPlaygroundScreen = () => {
    navigate(`/playground/${fileId}/${folderId}`)
  }
  return (
    <>
      <div className="pt-4 flex flex-row flex-wrap justify-between gap-4 mr-10 gap-y-6">
          <div onClick={navigateToPlaygroundScreen} className="w-[45%] p-2 border rounded-xl flex flex-row hover:shadow-xl shadow-blue-300 hover:scale-101 transition-all duration-200 hover:cursor-pointer justify-between items-center">
            <div className="flex flex-row gap-2 justify-between items-center">
              <img
                src="CodingLogo.png"
                alt="Logo Image"
                className="w-15 h-15"
              />
              <div className="text-sm flex flex-col">
                <span>{fileTitle}</span>
                <span>Language: {language}</span>
              </div>
            </div>
            <div className="flex flex-row gap-5 justify-between">
              <div onClick={deleteFile} className="text-sm hover:cursor-pointer transition-none duration-200">
                <span>
                  <FontAwesomeIcon icon={faTrash} />
                </span>
              </div>
              <div onClick={editFile} className="text-sm hover:cursor-pointer transition-none duration-200">
                <span>
                  <FontAwesomeIcon icon={faFeatherPointed} />
                </span>
              </div>
            </div>
          </div>
        </div>
    </>
  )
}

export default RightHome;
