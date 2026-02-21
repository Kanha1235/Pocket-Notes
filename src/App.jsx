import { useState } from 'react'
import './App.css'
import TitleNavigation from './components/titleNavigation/TitleNavigation'
import NoteSpace from './components/noteSpace/NoteSpace'
import HeroSection from './components/heroSection/HeroSection'
import {Routes, Route} from 'react-router-dom'

function App() {
  return (
    <>
      <TitleNavigation/>
      <Routes>
        <Route path = "/" element={<HeroSection/>}></Route>
        <Route path = "/:id" element={<NoteSpace/>} ></Route>
      </Routes>
    </>
  )
}

export default App
