import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from "react-router-dom"
import './index.css'
import App from './App.jsx'
import PlaygroundProvider from './context/Playground/PlaygroundProvider.jsx'
import PopupProvider from './context/Popup/PopupProvider.jsx'
import InputOutputProvider from './context/InputOutput/InputOutputProvider.jsx'

createRoot(document.getElementById('root')).render(
  <InputOutputProvider>
  <PlaygroundProvider>
    <PopupProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PopupProvider>
    </PlaygroundProvider>
  </InputOutputProvider>
)
