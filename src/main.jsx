import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from "./App"
import {BrowserRouter as Router} from 'react-router-dom'
import NotesContextProvider from './context/NotesContextProvider'
import ClickedContextProvider from './context/clickedContext/ClickedContextProvider'
createRoot(document.getElementById('root')).render(
   <ClickedContextProvider>
      <NotesContextProvider>
        <Router>
          <App />
        </Router>
      </NotesContextProvider>
   </ClickedContextProvider>
   
  
)
