import data from './data.json'
import { useEffect, useState, useContext, createContext } from "react";

const SearchContext = createContext();
export default function SearchBar({addObjective})
{
    {/* TODO: add dynamic search bar that finds objective based on 
	    name,
	    alias
        and excludes objectives that already exist in the list
	--> */}
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState(
        {
            [data.objectiveType.R1DUNGEON]: true,
            [data.objectiveType.R2DUNGEON]: true,
            [data.objectiveType.R3DUNGEON]: true,
            [data.objectiveType.R3POI]: true
        }
    );

    const onInputChange = (e) => {
        setQuery(e.target.value);
    }

    const onFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.value]: e.target.checked
        });
    }

    return (
        <>
            <input 
                id="objective-search-bar" 
                type="text" 
                placeholder="Objective name"
                onChange={onInputChange}

            />
            <SearchContext.Provider value={addObjective}>
                <SearchOptions query={query} filters={filters}/>
            </SearchContext.Provider>
            
            <section id="filters">
                <input type="checkbox" id="r1" name="r1" value={data.objectiveType.R1DUNGEON} checked={filters[data.objectiveType.R1DUNGEON]} onChange={onFilterChange}/>
                <label htmlFor="r1">R1 Dungeons</label><br/>
                <input type="checkbox" id="r2" name="r2" value={data.objectiveType.R2DUNGEON} checked={filters[data.objectiveType.R2DUNGEON]} onChange={onFilterChange}/>
                <label htmlFor="r2">R2 Dungeons</label><br/>
                <input type="checkbox" id="r3" name="r3" value={data.objectiveType.R3DUNGEON} checked={filters[data.objectiveType.R3DUNGEON]} onChange={onFilterChange}/>
                <label htmlFor="r3">R3 Dungeons</label><br/><br/>
                <input type="checkbox" id="pois" name="pois" value={data.objectiveType.R3POI} checked={filters[data.objectiveType.R3POI]} onChange={onFilterChange}/>
                <label htmlFor="pois">R3 PoIs</label><br/>
	        </section>
            {/* <section id="button-shortcuts">
                <fieldset>
                    <legend>Add/Remove</legend>
                    <button>R3 POIs</button>
                    <button>Wolfswood POIs</button>
                    <button>Pelias' Keep POIs</button>
                    <button>Star Point POIs</button>
                    <button>R3 Dungeons</button>
                    <button>R2 Dungeons</button>
                    <button>R1 Dungeons</button>
                </fieldset>
            </section> */}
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
    const addObjective = useContext(SearchContext);

    const addSearchOptionToTable = () => {
        const objToAdd = data.objectives.find((obj) => obj.name === name);
        addObjective(objToAdd);
    }

    return (
        <p
            onClick={addSearchOptionToTable}
        >
            {name}
            <span className="subtext">{alias}</span>
        </p>
    );
}
