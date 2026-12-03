import data from './data.json'
import Navbar from './Navbar'
import Clock from './Clock'
import SearchBar from './SearchBar'
import ObjectiveTable from './ObjectiveTable'
import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [objectives, setObjectives] = useState([]);
  
  /**
   * Upon page load, parse the objectives json file and create proper objects using the structure:
   * {
   *    name,
   *    type(from objectiveType enum),
   *    alias,
   *    delve mat
   * }
   */
  useEffect(() => {
    let tempObjectivesArray = [];

    

  }, []);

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
