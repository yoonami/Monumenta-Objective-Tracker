import Navbar from "./Navbar";
import Clock from "./Clock";
import SearchBar from "./SearchBar";
import ObjectiveTable from "./ObjectiveTable";
import { useState, useEffect } from "react";
// import { useCookies } from "react-cookie";

import './App.css'

function App() {
  const [objectiveItems, setObjectiveItems] = useState([]);
  const [nextReset, setNextReset] = useState();
  // const [cookies, setCookie, removeCookie] = useCookies(["filters", "objectives"]);

  useEffect(() => {
    const preExistingObjectives = localStorage.getItem("objectiveItems");
    if(preExistingObjectives) setObjectiveItems(JSON.parse(preExistingObjectives));
  },[]);

  useEffect(() => {
    localStorage.setItem("objectiveItems", JSON.stringify(objectiveItems));

  }, [objectiveItems]);

  const getFromLocalStorage = (key) => (JSON.parse(localStorage.getItem(key)));

  const setLocalStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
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
      setObjectiveItems(newObjectiveItems);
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
    setObjectiveItems(newObjectiveItems);
  }

  const clearObjectives = () => {
    setObjectiveItems([]);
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
          storedFilters={getFromLocalStorage("filters")} 
          updateFilters={(value) => setLocalStorage("filters", value)} 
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