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

  const deleteObjective = (name) => {
    const index = objectives.findIndex((obj) => obj.name === name);
    let newObjectives = (objectives.slice(0,index)).concat(objectives.slice(index+1,objectives.length));
    setObjectives(newObjectives);
  }

  return (
    <>
      <Navbar/>
      <section id="main-section">
        <Clock/>
        <SearchBar clearObjectives={clearObjectives} addObjective={addObjective} addMultipleObjectives={addMultipleObjectives}/>
        <ObjectiveTable objectives={objectives} deleteObjective={deleteObjective}/>
      </section>
    </>
  )
}

export default App