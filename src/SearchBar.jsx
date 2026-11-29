import objectives from './objectives.json'
import { useState } from "react";

export default function SearchBar()
{
    {/* TODO: add dynamic search bar that finds objective based on 
	    name,
	    alias,
	    items (epic crafting mats),
	    delve infusion name
	--> */}
    const [query, setQuery] = useState([]);

    const onInputChange = (e) => {
        setQuery(e.target.value);
    }

    return (
        <>
            <input 
                id="objective-search-bar" 
                type="text" 
                placeholder="Enter name of objective or epic crafting mat/infusion"
                onChange={onInputChange}
            />
            <SearchOptions query={query}/>
            <section id="filters">
                <div id="region-filter">
                    <input type="checkbox" id="r1" name="r1" value="r1" defaultChecked={true}/>
                    <label htmlFor="r1">Kings Valley</label><br/>
                    <input type="checkbox" id="r2" name="r2" value="r2" defaultChecked={true}/>
                    <label htmlFor="r2">Celsian Isles</label><br/>
                    <input type="checkbox" id="r3" name="r3" value="r3" defaultChecked={true}/>
                    <label htmlFor="r3">Architects Ring</label><br/><br/>
                </div>
                <div id="type-filter">
                    <input type="checkbox" id="dungeon" name="dungeon" value="dungeon" defaultChecked={true}/>
                    <label htmlFor="dungeon">Dungeon</label><br/>
                    <input type="checkbox" id="poi" name="poi" value="poi" defaultChecked={true}/>
                    <label htmlFor="poi">Point of Interest</label><br/>
                </div>
	        </section>
            <section id="button-shortcuts">
                {/* <!--TODO add confirm modal for deleting everything --> */}
                <button className="warning">Delete everything</button>
                <button>Add all R3 POIs</button>
                <button>Add all Wolfswood POIs</button>
                <button>Add all Pelias' Keep POIs</button>
                <button>Add all Star Point POIs</button>
                <button>Add all R3 Dungeons</button>
                <button>Add all R2 Dungeons</button>
                <button>Add all R1 Dungeons</button>
                {/* <!-- TODO: save loadout as a txt/json (TBD) file after prompting user for file name --> */}
                <button>Save loadout</button>
                <button>Load loadout</button>
            </section>
        </>
    );
}

function SearchOptions({query}) 
{
    const [options, setOptions] = useState([]);

    return (
        <div id="search-options">
            hi there
            <p>{query}</p>
        </div>
    );
}