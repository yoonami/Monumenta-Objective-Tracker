import Navbar from './Navbar'
import Clock from './Clock'
import SearchBar from './SearchBar'
import ObjectiveTable from './ObjectiveTable'
import { useState } from 'react'

import './App.css'

function App() {
  const [objectives, setObjectives] = useState([]);

  const addObjective = (objToAdd) => {
    if (!objectives.find((obj) => obj.name === objToAdd.name))
    {
      setObjectives([...objectives, objToAdd]);
    }
  }

  const addMultipleObjectives = (objToAdd) => {
    const a = new Set(objectives);
    const b = new Set(objToAdd);
    setObjectives(Array.from(a.union(b)));
  }

  const clearObjectives = () => {
    setObjectives([]);
  }

  return (
    <>
      <Navbar/>
      <section id="main-section">
        <Clock/>
        <SearchBar clearObjectives={clearObjectives} addObjective={addObjective} addMultipleObjectives={addMultipleObjectives}/>
        <ObjectiveTable objectives={objectives}/>
      </section>
    </>
  )
}

export default App