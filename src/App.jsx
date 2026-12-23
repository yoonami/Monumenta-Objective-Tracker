import Navbar from "./Navbar";
import Clock from "./Clock";
import SearchBar from "./SearchBar";
import ObjectiveTable from "./ObjectiveTable";
import { useState, useEffect } from "react";

import "./App.css";

const retrieveFromLocalStorage = (key, defaultReturnValue) => {
  const result = localStorage.getItem(key);
  return result ? JSON.parse(result) : defaultReturnValue;
}

function App() {
  const [objectiveItems, setObjectiveItems] = useState(retrieveFromLocalStorage("objectiveItems", []));
  const [nextReset, setNextReset] = useState(new Date(Date.UTC(0,0,0,0,0,0)));
  const [theme, setTheme] = useState(retrieveFromLocalStorage("theme", "dark"));

  useEffect(() => {
    localStorage.setItem("objectiveItems", JSON.stringify(objectiveItems));
  }, [objectiveItems]);

  const getFromLocalStorage = (key) => (JSON.parse(localStorage.getItem(key)));

  const setLocalStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  }

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setLocalStorage("theme", newTheme);
    setTheme(newTheme);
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
    setObjectiveItems(objectiveItems.filter((item) => item.name !== name));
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
    setObjectiveItems(newObjectiveItems)
  }

  return (
    <div className="app" id={theme}>
      <Navbar theme={theme} toggleTheme={toggleTheme}/>
      <section id="main-section">
        <Clock propagateNextReset={(t) => (setNextReset(t))}/>
        <SearchBar 
          storedFilters={getFromLocalStorage("filters")} 
          updateFilters={(value) => setLocalStorage("filters", value)} 
          clearObjectives={clearObjectives} 
          addObjective={addObjective} 
          addMultipleObjectives={addMultipleObjectives}
        />
        <ObjectiveTable nextReset={nextReset} objectiveItems={objectiveItems} deleteObjective={deleteObjective} updateObjective={updateObjective}/>
      </section>
    </div>
  )
}

export default App