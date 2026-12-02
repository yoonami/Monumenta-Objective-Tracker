import Navbar from './Navbar'
import Clock from './Clock'
import SearchBar from './SearchBar'
import ObjectiveTable from './ObjectiveTable'
import { useState } from 'react'

import './App.css'

function App() {
  const [objectives, setObjectives] = [];

  return (
    <>
      <Navbar/>
      <Clock/>
      <SearchBar />
      <ObjectiveTable/>
    </>
  )
}

export default App
