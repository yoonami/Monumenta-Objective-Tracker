import data from "./data.json";
import Navbar from "./Navbar";
import Clock from "./Clock";
import SearchBar from "./SearchBar";
import ObjectiveTable from "./ObjectiveTable";
import { useState, useEffect } from "react";
import { useCookies } from "react-cookie";

import './App.css'

function App() {
  const [objectiveItems, setObjectiveItems] = useState([]);
  const [nextReset, setNextReset] = useState();
  const [cookies, setCookie, removeCookie] = useCookies(["filters", "objectives"]);

  useEffect(() => {
    if(cookies.objectives) setObjectiveItems(cookies.objectives);
  },[]);

  /**
   * 
   * @param {Array} newObjectives Array of objective items to be saved to state and cookies
   */
  const saveObjectives = (newObjectives) => {
    setObjectiveItems(newObjectives)
    setCookie("objectives", newObjectives);
  }

  /**
   * 
   * @param {Date} t Date object of the next weekly reset
   */
  const setReset = (t) => {

  }

  /**
   * Add a single objective item
   * @param {string} objName Name of the objective to be added
   */
  const addObjective = (objName) => {
    if (!objectiveItems.find((item) => item.name === objName))
    {
      let newObjectiveItems = [...objectiveItems, { name: objName, completion: false, time: new Date() }];
      saveObjectives(newObjectiveItems);
    }
  }

  /**
   * Add an array of objectives
   * @param {Array} objToAdd List of objective names
   */
  const addMultipleObjectives = (objToAdd) => {
    let newObjectiveItems = objectiveItems;
    let nonDuplicateObjectives = objToAdd.filter((obj) => !newObjectiveItems.find((item) => item.name === obj));
    newObjectiveItems = newObjectiveItems.concat(nonDuplicateObjectives.map((obj) => ({name: obj, completion: false, time: new Date()})));
    saveObjectives(newObjectiveItems);
  }

  const clearObjectives = () => {
    saveObjectives([]);
  }

  /**
   * Given the name of an objective, remove it from the objectives state object
   * @param {string} name Name of the objective to remove
   */
  const deleteObjective = (name) => {
    let newObjectiveItems = objectiveItems.filter((item) => item.name !== name)
    saveObjectives(newObjectiveItems);
  }

  /**
   * Replace the pre-existing item in the array with the given one
   * @param {Object} itemToUpdate 
   */
  const updateObjective = (itemToUpdate) => {
    let newObjectiveItems = objectiveItems.reduce((arr, item) => {
      if(item.name === itemToUpdate.name) {
        item = itemToUpdate;
      }
      arr.push(item);
      return arr;
    },[]);
    saveObjectives(newObjectiveItems);
  }

  return (
    <>
      <Navbar/>
      <section id="main-section">
        <Clock/>
        <SearchBar 
          filterCookie={cookies.filters} 
          updateFilterCookie={(value) => setCookie("filters", value)} 
          clearObjectives={clearObjectives} 
          addObjective={addObjective} 
          addMultipleObjectives={addMultipleObjectives}
        />
        <ObjectiveTable objectiveItems={objectiveItems} deleteObjective={deleteObjective} updateObjective={updateObjective}/>
      </section>
    </>
  )
}

export default App