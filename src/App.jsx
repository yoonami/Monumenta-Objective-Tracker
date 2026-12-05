import Navbar from './Navbar'
import Clock from './Clock'
import SearchBar from './SearchBar'
import ObjectiveTable from './ObjectiveTable'
import { useState } from 'react'

import './App.css'

function App() {
  const [objectives, setObjectives] = useState([]);

  const addObjective = (obj) => {
    setObjectives([...objectives, obj]);
  }

  return (
    <>
      <Navbar/>
      <section id="main-section">
        <Clock/>
        <SearchBar addObjective = {addObjective} />
        <ObjectiveTable objectives = {objectives}/>
      </section>
    </>
  )
}

export default App