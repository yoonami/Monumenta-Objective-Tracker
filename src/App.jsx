import SearchBar from './SearchBar'
import Clock from './Clock'
import ObjectiveTable from './ObjectiveTable'
import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Monumenta Objective Tracker</h1>
      <SearchBar />
      <Clock/>
      <ObjectiveTable/>
    </>
  )
}

export default App
