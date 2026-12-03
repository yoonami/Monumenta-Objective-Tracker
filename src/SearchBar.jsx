import data from './data.json'
import { useEffect, useState } from "react";

export default function SearchBar()
{
    {/* TODO: add dynamic search bar that finds objective based on 
	    name,
	    alias,
	    items (epic crafting mats),
	    delve infusion name
        and excludes objectives that already exist in the list
	--> */}
    const [query, setQuery] = useState([]);
    const [filters, setFilters] = useState(
        {
            "r1": true,
            "r2": true,
            "r3": true,
            "pois": true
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
                placeholder="Enter name of objective or epic crafting mat/infusion"
                onChange={onInputChange}

            />
            <SearchOptions query={query} filters={filters}/>
            <section id="filters">
                <input type="checkbox" id="r1" name="r1" value="r1" checked={filters.r1} onChange={onFilterChange}/>
                <label htmlFor="r1">R1 Dungeons</label><br/>
                <input type="checkbox" id="r2" name="r2" value="r2" checked={filters.r2} onChange={onFilterChange}/>
                <label htmlFor="r2">R2 Dungeons</label><br/>
                <input type="checkbox" id="r3" name="r3" value="r3" checked={filters.r3} onChange={onFilterChange}/>
                <label htmlFor="r3">R3 Dungeons</label><br/><br/>
                <input type="checkbox" id="pois" name="pois" value="pois" checked={filters.pois} onChange={onFilterChange}/>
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

    // Filter, then search
    // Filter updates when filters property changes
    useEffect(() => {
        let listedObjectives = [];
        if(filters.dungeons) {
            const regions = ["r1","r2","r3"];
            for(const region of regions) {
                if(filters[region]) {
                    listedObjectives = listedObjectives.concat(objectives[region].dungeons);
                }
            }
        }
        // if(filters.pois && filters.r3) {
        //     for(const poiRegion of Object.keys(objectives.pois)) {
        //         listedObjectives = listedObjectives.concat(objectives.r3.pois[poiRegion]);
        //     }
        // }
        setOptions(listedObjectives);
    }, [filters]);


    // put this in div
    return (
        <div id="search-options">
            {options.map((value) => {
                let parsedStr = (value.name ? value.name : value).toLowerCase();
                if(parsedStr.includes(String(query).toLowerCase()))
                    return (<SearchOption key={value.name? value.name : value} name={value.name ? value.name : value}/>)
            })}
        </div>
    );
}

function SearchOption({name}) {
    const addObjectiveToList = (e) => {
        console.log(name);
    }

    return (
        <p
            onClick={addObjectiveToList}
        >
            {name}
        </p>
    );
}