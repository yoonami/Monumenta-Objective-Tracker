import data from "./data.json";
import Navbar from "./Navbar";
import Clock from "./Clock";
import SearchBar from "./SearchBar";
import ObjectiveTable from "./ObjectiveTable";
import { useState, useEffect } from "react";
import { useCookies } from "react-cookie";

import './App.css'

function App() {
  const [objectives, setObjectives] = useState([]);
  const [cookies, setCookie, removeCookie] = useCookies(["filters", "objectives"]);

  const updateCookie = (key, value) => {
    setCookie(key, value);
  }

  useEffect(() => {
    if(cookies.objectives) setObjectives(cookies.objectives);
  },[]);

  /**
   * Add a single objective
   * @param {string} objName Name of the objective to be added
   */
  const addObjective = (objName) => {
    if (!objectives.find((obj) => obj.name === objName))
    {
      const objToAdd = data.objectives.find((obj) => obj.name === objName);
      let newObjectives = [...objectives, objToAdd];
      setObjectives(newObjectives);
      setCookie("objectives", newObjectives);
    }
  }

  /**
   * Add an array of objectives
   * @param {Array} objToAdd List of objective objects
   */
  const addMultipleObjectives = (objToAdd) => {
    const a = new Set(objectives);
    const b = new Set(objToAdd);
    setObjectives(Array.from(a.union(b)));
  }

  const clearObjectives = () => {
    setObjectives([]);
  }

  /**
   * Given the name of an objective, remove it from the objectives state object
   * @param {string} name Name of the objective to remove
   */
  const deleteObjective = (name) => {
    setObjectives(objectives.filter((obj) => obj.name !== name));
  }

  return (
    <>
      <Navbar/>
      <section id="main-section">
        <Clock/>
        <SearchBar filterCookie={cookies.filters} updateFilterCookie={(v) => updateCookie("filters", v)} clearObjectives={clearObjectives} addObjective={addObjective} addMultipleObjectives={addMultipleObjectives}/>
        <ObjectiveTable objectives={objectives} deleteObjective={deleteObjective}/>
      </section>
    </>
  )
}

export default App