import data from "./data.json";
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

const getNextReset = () => {
  let currentTime = new Date();
  let daysUntilReset = currentTime.getDay() == 6 ? 6 : 5 - (currentTime.getDay() % 5);
  let result = new Date(Date.UTC(
      currentTime.getUTCFullYear(),
      currentTime.getUTCMonth(),
      currentTime.getDate() + daysUntilReset,
      17, 0, 0, 0
  ));
  // if the date is currently friday and the week has reset, get next friday
  if(currentTime.getDay() == 5 && result <= currentTime)
  {
      result.setDate(result.getDate() + 7);
  }
  return result;
}

function App() {
  const [objectiveItems, setObjectiveItems] = useState(retrieveFromLocalStorage("objectiveItems", []));
  const [nextReset, setNextReset] = useState(getNextReset);
  const [theme, setTheme] = useState(retrieveFromLocalStorage("theme", "dark"));
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
        setTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if(time >= nextReset) setNextReset(getNextReset());
  },[time]);

  // Auto-reset PoI to incomplete if a new week has started since last completion
  useEffect(() => {
    const lastReset = new Date(nextReset);
    lastReset.setDate(lastReset.getDate() - 7);

    const newObjectiveItems = objectiveItems.map((item) => {
      const objType = (data.objectives.find((obj) => (obj.name === item.name))).type;
      const itemTime = new Date(item.time);
      if(objType === 3 && itemTime < lastReset) {
        return {...item, time: new Date(), completion: false};
      }
      return item;
    });
    setObjectiveItems(newObjectiveItems);
  },[nextReset]);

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
        <Clock time={time} nextReset={nextReset}/>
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