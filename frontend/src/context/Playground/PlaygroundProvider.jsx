import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import {v4} from "uuid"
export const PlaygroundContext = createContext();
const initialData = [
    {
        id: v4(),
        title: "DSA",
        files: [
            {
                id: v4(),
                title: "Dynamic Programming",
                language: "C++",
                code:`cout<<"Hello World"<<endl;`
            }
        ]
    },
    {
        id: v4(),
        title: "Web Development",
        files: [
            {
                id: v4(),
                title: "Node.js",
                language: "JavaScript",
                code:`console.log("Hello World")`
            }
        ]
    }
]

const defaultCodes = {
    "C++":
    `
        #include <iostream>
        int main() {
            cout << "Hello World!" << endl;
            return 0;
        }
    `,
    "JavaScript": `console.log("Hell0 World!")`,
    "Python": `print("Hello World!")`,
    "Java":
        `
            class Main {
                public static void main(String[] args) {
                    System.out.println("Hello World!");
                }
            }
        `
}
const PlaygroundProvider = (props) => {
    const [folders, setFolders] = useState(() => {
        const localData = localStorage.getItem("Data")
        if (localData) {
            return JSON.parse(localData);
        }
        return initialData;
    });

    const createNewPlayground = (newPlaygroundInfo) => {
        const {folderNameField,fileNameField,languageNameField} = newPlaygroundInfo
        const newFolders = [...folders]
        newFolders.push({
            id: v4(),
            title: folderNameField,
            files: [
                {
                    id: v4(),
                    title: fileNameField,
                    language: languageNameField,
                    code:defaultCodes[languageNameField]
                }
            ]
        })
        localStorage.setItem("Data", JSON.stringify(newFolders));
        setFolders(newFolders)
    }
    const createNewFolder = (newFolderInfo) => {
        const {folderNameField} = newFolderInfo
        const newFolders = [...folders]
        newFolders.push({
            id: v4(),
            title: folderNameField,
            files: [
            ]
        })
        localStorage.setItem("Data", JSON.stringify(newFolders));
        setFolders(newFolders)
    }

    const createNewFile = (newFileInfo, folderId) => {
        const { fileNameField, languageNameField } = newFileInfo;
        const allFolders = [...folders];
        const updatedFolder = allFolders.map((folder) => {
            if (folder.id === folderId) {
                const allFiles = folder.files;
                allFiles.push({
                    id: v4(),
                    title: fileNameField,
                    language: languageNameField,
                    code: defaultCodes[languageNameField]
                })
                folder.files = allFiles;
            }
            return folder;
        })
        localStorage.setItem("Data", JSON.stringify(updatedFolder));
        setFolders(updatedFolder)
    }

    const deleteFolder = (id) => {
        const updatedFolders = folders.filter((folder) => {
            return folder.id !== id;
        });
        localStorage.setItem("Data", JSON.stringify(updatedFolders));
        setFolders(updatedFolders);
    }
    const deleteFile = (fileId, folderId) => {
        const updatedFolders = folders.map((folder) => {
            if (folder.id === folderId) {
                const files = folder.files;
                const updatedFiles = files.filter((file) => {
                    return file.id !== fileId
                })
                folder.files = updatedFiles;
            }
            return folder;
        });
        localStorage.setItem("Data", JSON.stringify(updatedFolders));
        setFolders(updatedFolders);
    }

    const editFolder = (updatedFolderInfo, id) => {
        const {folderNameField} = updatedFolderInfo
        const updatedFolder = folders.map((folder) => {
            if (folder.id === id) {
                folder.title = folderNameField;
            }
            return folder
        })
        localStorage.setItem("Data", JSON.stringify(updatedFolder));
        setFolders(updatedFolder);
    }
    const editFileName = (updatedFileInfo, folderId, fileId) => {
        const {fileNameField} = updatedFileInfo
        const updatedFolder = folders.map((folder) => {
            if (folder.id === folderId) {
                const files = folder.files;
                const updatedFile = files.map((file) => {
                    if (file.id === fileId) {
                        file.title = fileNameField
                    }
                    return file;
                })
                folder.files = updatedFile;
            }
            return folder
        })
        localStorage.setItem("Data", JSON.stringify(updatedFolder));
        setFolders(updatedFolder);
    }

    useEffect(() => {
        localStorage.setItem("Data", JSON.stringify(folders));
    },[]);

    const playgroundFreature = {
        folders,
        createNewPlayground,
        createNewFolder,
        deleteFolder,
        editFolder,
        editFileName,
        deleteFile,
        createNewFile
    }
  return (
      <PlaygroundContext.Provider value={playgroundFreature}>
          {props.children}
    </PlaygroundContext.Provider>
  )
}

export default PlaygroundProvider
