import data from './data.json'
import { 
    useEffect, 
    useState, 
    useContext, 
    createContext,
    useRef
} 
from "react";

const SearchContext = createContext();
export default function SearchBar({storedFilters, updateFilters, clearObjectives, addObjective, addMultipleObjectives})
{
    const [query, setQuery] = useState("");
    const [searchBarFocus, setSearchBarFocus] = useState(false);
    const [filters, setFilters] = useState(
        {
            [data.objectiveType.R1DUNGEON]: true,
            [data.objectiveType.R2DUNGEON]: true,
            [data.objectiveType.R3DUNGEON]: true,
            [data.objectiveType.R3POI]: true
        }
    );
    const ref = useRef(null);

    useEffect(() => {
        if(storedFilters) setFilters(storedFilters);

        const handleClickOut = (event) => {
            if (ref.current && !ref.current.contains(event.target)) setSearchBarFocus(false);
        }

        document.addEventListener("mousedown", handleClickOut);
        return () => document.removeEventListener("mousedown", handleClickOut)
    }, []);

    const onInputChange = (e) => {
        setQuery(e.target.value);
    }

    const onFilterChange = (e) => {
        const newFilterValue = {...filters, [e.target.value]: e.target.checked}
        setFilters(newFilterValue);
        updateFilters(newFilterValue);
    }

    const onShortcutButtonClick = (e) => {
        const criteria = e.target.value.split("=");
        const objectivesToAdd = data.objectives.filter((obj) => obj[criteria[0]] == criteria[1]).map((obj) => obj.name);
        addMultipleObjectives(objectivesToAdd);
    }

    const onClearButtonClick = () => {
        if(confirm("Are you sure you want to clear all objectives from the table?")) clearObjectives();
    }

    return (
        <>
            <section id="filters">
                <div>
                    <input type="checkbox" id="r1" name="r1" value={data.objectiveType.R1DUNGEON} checked={filters[data.objectiveType.R1DUNGEON]} onChange={onFilterChange}/>
                    <label htmlFor="r1">R1 Dungeons</label>
                </div>
                <div>
                    <input type="checkbox" id="r2" name="r2" value={data.objectiveType.R2DUNGEON} checked={filters[data.objectiveType.R2DUNGEON]} onChange={onFilterChange}/>
                    <label htmlFor="r2">R2 Dungeons</label>
                </div>
                <div>
                    <input type="checkbox" id="r3" name="r3" value={data.objectiveType.R3DUNGEON} checked={filters[data.objectiveType.R3DUNGEON]} onChange={onFilterChange}/>
                    <label htmlFor="r3">R3 Dungeons</label>
                </div>
                <div>
                    <input type="checkbox" id="pois" name="pois" value={data.objectiveType.R3POI} checked={filters[data.objectiveType.R3POI]} onChange={onFilterChange}/>
                    <label htmlFor="pois">R3 PoIs</label>
                </div>
	        </section>
            <section id="search-bar-section" ref={ref}>
                <input 
                    id="objective-search-bar" 
                    type="text" 
                    placeholder="Objective name"
                    onChange={onInputChange}
                    onFocus={() => setSearchBarFocus(true)}
                />
                {searchBarFocus ? <SearchContext.Provider value={{setSearchBarFocus,addObjective}}>
                    <SearchOptions query={query} filters={filters}/>
                </SearchContext.Provider> : <></>}
            </section>
            <section id="button-shortcuts">
                <button className="warning-button" onClick={onClearButtonClick}>Clear</button>
                <button className="default-button" value={"type=2"} onClick={onShortcutButtonClick}>R3 Dungeons</button>
                <button className="default-button" value={"type=1"} onClick={onShortcutButtonClick}>R2 Dungeons</button>
                <button className="default-button" value={"type=0"} onClick={onShortcutButtonClick}>R1 Dungeons</button>
                <button className="default-button" value={"type=3"} onClick={onShortcutButtonClick}>R3 PoIs</button>
                <button className="default-button" value={"drop=Fenian Flower"} onClick={onShortcutButtonClick}>Wolfswood POIs</button>
                <button className="default-button" value={"drop=Iridium Catalyst"} onClick={onShortcutButtonClick}>Pelias' Keep POIs</button>
                <button className="default-button" value={"drop=Dust of the Herald"} onClick={onShortcutButtonClick}>Star Point POIs</button>
            </section>
        </>
    );
}

function SearchOptions({query, filters}) 
{
    const [options, setOptions] = useState([]);

    // Filter out objectives that are not selected
    useEffect(() => {
        setOptions(data.objectives.filter((obj) => filters[obj.type]));
    }, [filters]);

    return (
        <div id="search-options">
            {
                options.filter((obj) => {
                    const pName = obj.name.toLowerCase();
                    const pQuery = query.toLowerCase();
                    const aliasMatch = obj.alias ? (obj.alias.toLowerCase()).includes(pQuery) : false;
                    return pName.includes(pQuery) || aliasMatch;
                }).map((obj, index) => (<SearchOption key={index} name={obj.name} alias={obj.alias ? obj.alias : ""} />))
            }
        </div>
    );
}

function SearchOption({name, alias}) { 
    const { setSearchBarFocus, addObjective } = useContext(SearchContext);

    const addSearchOptionToTable = () => {
        addObjective(name);
        setSearchBarFocus(false);
    }

    return (
        <p
            onClick={(addSearchOptionToTable)}
        >
            {name}
            <span className="subtext">{alias}</span>
        </p>
    );
}
